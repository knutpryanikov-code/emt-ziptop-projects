#!/usr/bin/env node
/**
 * Безопасный деплой в Yandex Object Storage согласно agents.md §3.
 *
 * Алгоритм:
 *   1. Pre-flight: запрет dotfiles/symlinks/.map/неизвестных расширений,
 *      запрет http://localhost, http://127.0.0.1, *.ts.net в HTML.
 *   2. Phase 1: загрузка НЕ-HTML файлов (_astro/*, images, ...) + проверка.
 *   3. Phase 2: только после успеха Phase 1 — HTML (включая extensionless ключ 'проекты').
 *   4. Никогда не удаляет ключи (no --delete, no prune).
 *
 * Использование:
 *   node scripts/deploy.mjs [--target stage|prod] [--dry-run] [--dist dist]
 *
 * Env:
 *   S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY — статические ключи сервисного аккаунта.
 *   Публичные переменные сборки не содержат секретов (agents.md §3.2).
 */
import { createReadStream, promises as fs, statSync, lstatSync } from 'node:fs';
import path from 'node:path';
import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
} from '@aws-sdk/client-s3';

const TARGETS = {
  stage: {
    bucket: 'catalog-mvp',
    endpoint: 'https://storage.yandexcloud.net',
    origin: 'https://catalog-mvp.storage.yandexcloud.net',
  },
  prod: {
    bucket: 'xn--g1acsdbq.xn--p1ai',
    endpoint: 'https://storage.yandexcloud.net',
    origin: 'https://xn--g1acsdbq.xn--p1ai',
  },
};

const PREFIX = 'проекты';
const EXTENSIONLESS_ROUTES = ['']; // корень: dist/index.html -> 'проекты' и 'проекты/index.html'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

function parseArgs() {
  const args = process.argv.slice(2);
  const get = (name, dflt) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 ? args[i + 1] : dflt;
  };
  return {
    target: get('target', 'stage'),
    dist: get('dist', 'dist'),
    dryRun: args.includes('--dry-run'),
  };
}

async function collectFiles(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) fail(`symlink запрещён: ${full}`);
    if (entry.isDirectory()) out.push(...await collectFiles(full));
    else out.push(full);
  }
  return out;
}

function fail(msg) {
  console.error(`✖ ОТКАЗ: ${msg}`);
  process.exit(1);
}

async function preflight(files, dist) {
  for (const file of files) {
    const rel = path.relative(dist, file);
    const base = path.basename(file);
    if (base.startsWith('.')) fail(`dotfile запрещён: ${rel}`);
    if (base.endsWith('.map')) fail(`sourcemap запрещён: ${rel}`);
    const ext = path.extname(base).toLowerCase();
    if (!MIME[ext]) fail(`неизвестное расширение '${ext}': ${rel}`);
    if (ext === '.html') {
      const content = await fs.readFile(file, 'utf8');
      for (const bad of ['http://localhost', 'http://127.0.0.1', '.ts.net']) {
        if (content.includes(bad)) fail(`в ${rel} найдено запрещённое: ${bad}`);
      }
    }
  }
}

function cacheControl(relKey) {
  if (relKey.startsWith('_astro/')) return 'public, max-age=31536000, immutable';
  if (relKey.endsWith('.html')) return 'public, max-age=0, must-revalidate';
  return 'public, max-age=3600, must-revalidate';
}

function remoteKeysFor(rel) {
  // 'index.html' -> ['index.html', ''] (extensionless)
  if (rel === 'index.html') return ['index.html', ''];
  if (rel.endsWith('/index.html')) {
    const dir = rel.slice(0, -'/index.html'.length);
    return [`${dir}/index.html`, dir];
  }
  return [rel];
}

async function remoteETag(s3, bucket, key) {
  try {
    const head = await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    return head.ETag?.replace(/"/g, '') ?? null;
  } catch (e) {
    if (e.name === 'NotFound' || e.$metadata?.httpStatusCode === 404) return null;
    throw e;
  }
}

async function main() {
  const { target, dist, dryRun } = parseArgs();
  const cfg = TARGETS[target];
  if (!cfg) fail(`неизвестный target '${target}' (stage|prod)`);

  if (lstatSync(dist, { throwIfNoEntry: false })?.isDirectory() !== true) {
    fail(`каталог сборки не найден: ${dist}. Сначала: PUBLIC_SITE_ORIGIN=${cfg.origin} npm run build`);
  }

  console.log(`Цель: ${target} -> s3://${cfg.bucket}/${PREFIX}/ ${dryRun ? '(DRY-RUN)' : ''}`);

  const s3 = new S3Client({
    region: 'ru-central1',
    endpoint: cfg.endpoint,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID ?? fail('нет env S3_ACCESS_KEY_ID'),
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? fail('нет env S3_SECRET_ACCESS_KEY'),
    },
  });

  // --- Pre-flight ---
  const files = await collectFiles(dist);
  await preflight(files, dist);
  console.log(`Pre-flight OK: ${files.length} файлов`);

  // --- План: ключи и метаданные ---
  const plan = [];
  for (const file of files) {
    const rel = path.relative(dist, file).split(path.sep).join('/');
    const body = await fs.readFile(file);
    for (const rk of remoteKeysFor(rel)) {
      plan.push({
        key: `${PREFIX}/${rk}`.replace(/\/$/, '') || PREFIX,
        rel,
        body,
        contentType: MIME[path.extname(rel).toLowerCase()],
        cacheControl: cacheControl(rk),
        size: statSync(file).size,
        localMd5: undefined, // ETag сравнение по md5 для single-part upload
      });
    }
  }

  // --- Сравнение с удалённым состоянием (head-object) ---
  const { createHash } = await import('node:crypto');
  let uploaded = 0, unchanged = 0;
  const uploadOne = async (p) => {
    const md5 = createHash('md5').update(p.body).digest('base64');
    const remote = await remoteETag(s3, cfg.bucket, p.key);
    if (remote && remote === createHash('md5').update(p.body).digest('hex')) {
      unchanged++;
      return;
    }
    if (!dryRun) {
      await s3.send(new PutObjectCommand({
        Bucket: cfg.bucket,
        Key: p.key,
        Body: p.body,
        ContentType: p.contentType,
        CacheControl: p.cacheControl,
      }));
    }
    uploaded++;
    console.log(`  ${dryRun ? '[dry] ' : ''}+ ${p.key} (${p.contentType})`);
  };

  // --- Phase 1: НЕ-HTML (ассеты _astro/, images, ...) ---
  console.log(`Phase 1: ассеты (${plan.filter(p => !p.rel.endsWith('.html')).length} ключей)`);
  for (const p of plan.filter(p => !p.rel.endsWith('.html'))) await uploadOne(p);

  // --- Phase 2: HTML — только после успешной Phase 1 ---
  console.log(`Phase 2: HTML (${plan.filter(p => p.rel.endsWith('.html')).length} ключей)`);
  for (const p of plan.filter(p => p.rel.endsWith('.html'))) await uploadOne(p);

  console.log(`Готово: загружено ${uploaded}, без изменений ${unchanged}. Удалений не выполнялось.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
