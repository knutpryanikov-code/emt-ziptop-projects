# ЗИПТОП «Проекты» (`/проекты`) — Repository Guidelines

This repository builds and publishes the **Проекты** section of ЗИПТОП at `/проекты`. The main site (`/`, `/ru/`, `/zh/`, `/подключиться`, `/_astro/`) is owned by the separate `emt/ziptop` repository.

## 1. Tech stack

- **Runtime**: Node.js `>=22.12.0` and `npm`.
- **Framework**: **Astro** (`astro` v5+, `output: 'static'`). Render meaningful HTML at build time without requiring JavaScript for the initial view.
- **Interactive islands**: **React** (`@astrojs/react`, `react`, `react-dom`) mounted with Astro client directives (`client:load`, `client:visible`, `client:idle`). Keep interactive controls disabled until hydrated or provide SSR fallback so early input is not lost.
- **Styling**: **Tailwind CSS v4** via `@tailwindcss/vite` (`tailwindcss`).
- **Language / fonts**: TypeScript. Use the system font stack with Cyrillic/Chinese fallbacks; do not add remote font dependencies or third-party scripts on critical paths.
- **Brand palette**: `#142236` ink, `#801019` accent red, `#111d2e` dark surface, `#f1f3f6` paper background.

## 2. Astro configuration and client paths

Because this app is hosted under the `/проекты` subpath of a shared Object Storage bucket, configure `astro.config.mjs` explicitly:

```js
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.PUBLIC_SITE_ORIGIN || 'https://catalog-mvp.website.yandexcloud.net',
  base: '/проекты',
  output: 'static',
  integrations: [react()],
  build: {
    assets: '_astro',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### Rules for client and asset paths

1. **Always use `base: '/проекты'`**:
   - Astro automatically prefixes bundled JS/CSS chunks and React island hydration scripts with `/проекты/_astro/...`.
   - This isolates all hashed assets under `проекты/_astro/` in Object Storage and prevents collisions with the main repository's `/_astro/` directory.
2. **Internal links and `public/` assets**:
   - Never hardcode root-relative `/images/...` or `/about` for files inside this repo — `/` points to the main ЗИПТОП site.
   - Always build internal paths using `import.meta.env.BASE_URL` (e.g. `${import.meta.env.BASE_URL}/images/cover.webp` or a small `withBase(path)` helper that avoids double slashes).
   - Links back to the main site (e.g., `/ru/index.html`, `/zh/index.html`, `/подключиться`) should be explicit root-relative paths without `BASE_URL`.
3. **Subpages and React client routing**:
   - Yandex Object Storage is a static file origin without SPA fallback rewrites. Prefer Astro file-based static pages (`src/pages/index.astro`, `src/pages/<slug>/index.astro` via `getStaticPaths()`) so every URL has a real `index.html`.
   - For client-side filtering, tabs, or detail views inside a React island, use **hash state** (`#...`) or **query parameters** (`?project=...`), or `history.pushState` only for routes that also have prerendered static `index.html` files. Never rely on unbacked client-only pathnames that 404 on reload.
4. **Local dev URLs**:
   - With `base: '/проекты'`, `astro dev` serves the app at `http://127.0.0.1:4321/проекты/`.
   - If you want `/проекты` (without trailing slash) to work in `astro dev`, add a Vite `configureServer` middleware rewriting `/${encodeURIComponent('проекты')}` to `url.pathname + '/' + url.search`.

## 3. Publishing to Yandex Object Storage

### Targets

- **Stage**: bucket `catalog-mvp`, endpoint `https://storage.yandexcloud.net`, public origin `https://catalog-mvp.website.yandexcloud.net` (URL: `https://catalog-mvp.website.yandexcloud.net/проекты`).
- **Production**: bucket `xn--g1acsdbq.xn--p1ai`, endpoint `https://storage.yandexcloud.net`, public origin `https://xn--g1acsdbq.xn--p1ai` (URL: `https://xn--g1acsdbq.xn--p1ai/проекты`).
- Deploy only to the target explicitly requested by the user.

### Prefix and key mapping

Map every file in `dist/` to the `проекты/` prefix in the target bucket:

| Local file in `dist/` | Remote Object Storage key(s) | `Content-Type` / `Cache-Control` |
| --- | --- | --- |
| `dist/index.html` | `проекты/index.html` **and** extensionless `проекты` | `text/html; charset=utf-8` · `public, max-age=0, must-revalidate` |
| `dist/<subroute>/index.html` | `проекты/<subroute>/index.html` (and `проекты/<subroute>` if linked without trailing slash) | `text/html; charset=utf-8` · `public, max-age=0, must-revalidate` |
| `dist/_astro/*` | `проекты/_astro/*` | MIME by extension · `public, max-age=31536000, immutable` |
| Other static files (`svg`, `webp`, `png`, `json`, etc.) | `проекты/<relative-path>` | MIME by extension · `public, max-age=3600, must-revalidate` |

Publishing the extensionless key `проекты` with `Content-Type: text/html; charset=utf-8` is required so `https://<origin>/проекты` works directly on Yandex Object Storage's HTTPS endpoint.

### Safe deployment algorithm

1. **Build with the target's public origin**:
   - Stage: `PUBLIC_SITE_ORIGIN=https://catalog-mvp.website.yandexcloud.net npm run build`
   - Prod: `PUBLIC_SITE_ORIGIN=https://xn--g1acsdbq.xn--p1ai npm run build`
2. **Pre-flight checks**:
   - Refuse dotfiles, symlinks, `.map` sourcemaps, and unknown file extensions.
   - Refuse any HTML containing `http://localhost`, `http://127.0.0.1`, or private `.ts.net` addresses.
   - Never put secrets, private records, or credentials in `PUBLIC_*` variables, frontend bundles, or the public bucket.
3. **Upload assets before HTML**:
   - Phase 1: Upload all non-HTML files (`проекты/_astro/*`, images, etc.) via `yc storage s3api put-object` (or S3-compatible client) and verify remote metadata/checksums.
   - Phase 2: Only after Phase 1 succeeds, upload HTML files (`проекты/<subroute>/index.html`, `проекты/index.html`, `проекты`).
4. **Never prune the bucket**:
   - Never run `s3 sync --delete` or delete keys outside `проекты/`.
   - Preserve previously uploaded hashed `проекты/_astro/*` files so users with cached HTML do not hit missing chunks.
5. **Dry-run first**:
   - Provide a `--dry-run` / plan command that checks remote keys (`head-object`) and reports new, changed, and unchanged objects before writing anything.

## 4. Publishing via GitHub Actions

- **Workflow**: `.github/workflows/build-and-deploy.yml` (`build-and-deploy`). Required repository secrets (`S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`) are already configured.
- **Automatic prod deploy**: every push to `main` installs dependencies, builds with `PUBLIC_SITE_ORIGIN=https://xn--g1acsdbq.xn--p1ai`, and runs `node scripts/deploy.mjs --target prod` (skipping `stage`).
- **Manual / production deploy**: in GitHub go to **Actions → build-and-deploy → Run workflow**, select `target: stage` or `target: prod` (and optionally `dry_run: true` to plan without uploading).
- **Rules**: never commit secrets, never change `base: '/проекты'`, and never add `--delete` or prune flags to `scripts/deploy.mjs`.

## 5. Projects page layout & content (`/проекты`)

- **Data & media**: keep project records in a typed module (e.g. `src/data/projects.ts`) and images in `public/images/projects/`, always referenced with `withBase('/images/projects/...')`.
- **List layout**: display projects on `src/pages/index.astro` as a clean **vertical list** of project items (image + text side-by-side on desktop, stacked on mobile).
- **Required fields per project**:
  1. **Project name** — clear title (`<h2>`), linking to its static detail page `withBase(`/${project.slug}/`) ` when a detail page exists.
  2. **Medium-sized image** — `~260–320px` wide on desktop (`aspect-ratio: 3 / 2`, `object-fit: cover`, `decoding="async"`, `loading="lazy"` after the first item).
  3. **Short description** — 2–3 concise sentences describing the scope, supply, or outcome.
  4. **Type badges** — 1–3 compact pill badges showing the project type (for example: `Оборудование`, `Поставка`, `Партнёрство`, `Сертификация`) using the brand palette (`#f1f3f6` / `#142236` or `#801019`).
