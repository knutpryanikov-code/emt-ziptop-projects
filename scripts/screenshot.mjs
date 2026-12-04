/**
 * Скриншоты главных страниц живых проектов -> public/images/projects/<file>
 * Вызывается автоматически перед `astro build` (см. package.json -> scripts.build),
 * поэтому работает в существующем CI build-and-deploy без отдельного workflow.
 *
 * Для нового проекта: добавьте запись в TARGETS и обновите src/data/projects.ts.
 * Локально можно пропустить: SKIP_SCREENSHOTS=1 npm run build
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { execSync } from 'node:child_process';

if (process.env.SKIP_SCREENSHOTS === '1') {
  console.log('SKIP_SCREENSHOTS=1 — скриншоты пропущены');
  process.exit(0);
}

const TARGETS = [
  { file: 'avtoimport-analitika.jpg', url: 'https://autoai.kimi.page/' },
  { file: 'noga-dog.jpg', url: 'https://nogadog.kimi.page/' },
  { file: 'auai.jpg', url: 'https://auai.kimi.page/' },
  { file: 'tishedog.jpg', url: 'https://tishedog.kimi.page/' },
  { file: 'umnik.jpg', url: 'https://umnik.kimi.page/' },
  { file: 'ziptop-eco.jpg', url: 'https://ziptop.kimi.page/' },
  { file: 'billiard.jpg', url: 'https://billiard.kimi.page/' },
  { file: 'rasslabletik.jpg', url: 'https://shtill.kimi.page/' },
  { file: 'vitamin.jpg', url: 'https://kodex.kimi.page/' },
  { file: 'vitamin2.jpg', url: 'https://ritmus.kimi.page/' },
  { file: 'marsai.jpg', url: 'https://marsai.kimi.page/' },
  { file: 'bankmaxima.jpg', url: 'https://bankmaxima.kimi.page/' },
  { file: 'noema.jpg', url: 'https://noemas.kimi.page/' },
  { file: 'flux3d.jpg', url: 'https://3dflux.kimi.page/' },
  { file: 'planner.jpg', url: 'https://зиптоп.рф/каталог/admin/planner/' },
  { file: 'billiard3d.jpg', url: 'https://3dbilliard.kimi.page/' },
];

// Идемпотентно: если chromium уже установлен, команда завершается быстро
execSync('npx playwright install --with-deps chromium', { stdio: 'inherit' });

await mkdir('public/images/projects', { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });

for (const t of TARGETS) {
  try {
    await page.goto(t.url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `public/images/projects/${t.file}`, type: 'jpeg', quality: 82 });
    console.log(`OK ${t.file} <- ${t.url}`);
  } catch (e) {
    // Не роняем сборку: если сайт недоступен, остаётся предыдущий скриншот
    console.error(`SKIP ${t.url}: ${e.message}`);
  }
}

await browser.close();
