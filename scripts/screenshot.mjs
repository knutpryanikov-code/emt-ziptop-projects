/**
 * Скриншоты главных страниц живых проектов -> public/images/projects/<file>
 * По умолчанию пропускает уже существующие файлы (инкрементально).
 * Чтобы переснять все скриншоты: REFRESH_SCREENSHOTS=1 npm run build
 * Чтобы полностью пропустить: SKIP_SCREENSHOTS=1 npm run build
 */
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { execSync } from "node:child_process";
import { chromium } from "playwright";

if (process.env.SKIP_SCREENSHOTS === "1") {
  console.log("SKIP_SCREENSHOTS=1 — скриншоты пропущены");
  process.exit(0);
}

const TARGETS = [
  { file: "avtoimport-analitika.jpg", url: "https://autoai.kimi.page/" },
  { file: "noga-dog.jpg", url: "https://nogadog.kimi.page/" },
  { file: "auai.jpg", url: "https://auai.kimi.page/" },
  { file: "tishedog.jpg", url: "https://tishedog.kimi.page/" },
  { file: "umnik.jpg", url: "https://umnik.kimi.page/" },
  { file: "ziptop-eco.jpg", url: "https://ziptop.kimi.page/" },
  { file: "billiard.jpg", url: "https://billiard.kimi.page/" },
  { file: "rasslabletik.jpg", url: "https://shtill.kimi.page/" },
  { file: "vitamin.jpg", url: "https://kodex.kimi.page/" },
  { file: "vitamin2.jpg", url: "https://ritmus.kimi.page/" },
  { file: "marsai.jpg", url: "https://marsai.kimi.page/" },
];

const refresh = process.env.REFRESH_SCREENSHOTS === "1";
const pending = refresh
  ? TARGETS
  : TARGETS.filter((t) => !existsSync(`public/images/projects/${t.file}`));

if (pending.length === 0) {
  console.log("Все скриншоты уже существуют — шаг пропущен.");
  process.exit(0);
}

console.log(`Нужно снять скриншотов: ${pending.length} из ${TARGETS.length}`);
execSync("npx playwright install --with-deps chromium", { stdio: "inherit" });
await mkdir("public/images/projects", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });

for (const t of pending) {
  try {
    await page.goto(t.url, { waitUntil: "load", timeout: 25000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `public/images/projects/${t.file}`, type: "jpeg", quality: 82 });
    console.log(`OK ${t.file} <- ${t.url}`);
  } catch (e) {
    console.error(`SKIP ${t.url}: ${e.message}`);
  }
}

await browser.close();
