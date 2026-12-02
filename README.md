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
| `scripts/deploy.mjs` | Двухфазный деплой: ассеты → HTML, dry-run, без удалений |
| `.github/workflows/deploy.yml` | Сборка и публикация по пушу в `main` или вручную (stage/prod) |

## Секреты CI (GitHub → Settings → Secrets)

- `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` — статические ключи сервисного
  аккаунта Yandex Cloud с правами только на запись в целевые бакеты.

## Цели

- Stage: `https://catalog-mvp.storage.yandexcloud.net/проекты`
- Prod: `https://xn--g1acsdbq.xn--p1ai/проекты`
