# ЗИПТОП «Проекты» (`/проекты`)

Статический раздел проектов ЗИПТОП, собираемый Astro и публикуемый
в Yandex Object Storage по правилам, описанным в [agents.md](./agents.md).

## Быстрый старт

```bash
npm install
npm run dev          # http://127.0.0.1:4321/проекты/
npm run build        # сборка в dist/
npm run deploy:dry-run -- --target stage
npm run deploy:prod
```

## Структура

| Путь | Назначение |
| --- | --- |
| `agents.md` | Правила репозитория для AI-агентов (публикация, пути, безопасность) |
| `astro.config.mjs` | `base: '/проекты'`, статический вывод, Tailwind v4 |
| `src/lib/paths.ts` | `withBase()` — единственный способ строить внутренние пути |
| `src/data/projects.ts` | Типизированные данные проектов (agents.md §5) |
| `public/images/projects/` | Изображения проектов |
| `scripts/deploy.mjs` | Двухфазный деплой: ассеты → HTML, dry-run, без удалений |
| `.github/workflows/build-and-deploy.yml` | Авто-деплой stage на push; ручной запуск stage/prod + dry_run |

## Секреты CI (GitHub → Settings → Secrets)

Добавьте два секрета в **Settings → Secrets and variables → Actions → New repository secret**:

| Name | Value |
| --- | --- |
| `S3_ACCESS_KEY_ID` | статический ключ сервисного аккаунта Yandex Cloud |
| `S3_SECRET_ACCESS_KEY` | секрет статического ключа |

Подробный пошаговый гайд: [docs/ci-secrets.md](./docs/ci-secrets.md) —
создание сервисного аккаунта с минимальными правами (`storage.uploader` + `storage.viewer`),
генерация ключей, ротация.

## Цели

- Stage: `https://catalog-mvp.storage.yandexcloud.net/проекты`
- Prod: `https://xn--g1acsdbq.xn--p1ai/проекты`
