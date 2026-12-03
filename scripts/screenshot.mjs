/**
 * Скриншоты главных страниц живых проектов -> public/images/projects/<slug>.jpg
 * Запускается автоматически в GitHub Actions (screenshots.yml).
 * Для нового проекта добавьте запись в TARGETS и обновите src/data/projects.ts.
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const TARGETS = [
  { file: 'avtoimport-analitika.jpg', url: 'https://auai.kimi.page/' },
  { file: 'noga-dog.jpg', url: 'https://nogadog.kimi.page/' },
];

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
    console.error(`FAIL ${t.url}: ${e.message}`);
    process.exitCode = 1;
  }
}

await browser.close();
