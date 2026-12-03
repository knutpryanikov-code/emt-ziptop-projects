# Настройка CI: доступ к Yandex Object Storage

Шаги 1–4 выполняются **один раз**. Далее деплой работает автоматически по пушу в `main`.

## 1. Создание сервисного аккаунта (минимальные права)

В консоли Yandex Cloud: **IAM → Сервисные аккаунты → Создать сервисный аккаунт**

- Имя: `ziptop-deployer`
- Роли — только две, обе на **уровне каталога** (folder):
  - `storage.uploader` — запись объектов (без права чтения чужих данных)
  - `storage.viewer` — нужен для `head-object` в dry-run режиме

> Принцип минимальных привилегий: аккаунт может писать и проверять объекты,
> но не может удалять бакеты, менять их настройки или читать данные других проектов.

## 2. Статические ключи доступа

**IAM → Сервисные аккаунты → ziptop-deployer → Ключи → Создать статический ключ доступа**

- Описание: `github-actions-ziptop-projects`
- Сохраните `access_key_id` и `secret_access_key` — секрет показывается **один раз**.

## 3. Добавление секретов в GitHub

В репозитории: **Settings → Secrets and variables → Actions → New repository secret**

| Name | Value |
| --- | --- |
| `S3_ACCESS_KEY_ID` | ключ из шага 2 (например, `YCAJE...`) |
| `S3_SECRET_ACCESS_KEY` | секрет из шага 2 |

Имена должны совпадать точно — workflow читает их через `${{ secrets.S3_ACCESS_KEY_ID }}`.

## 4. Проверка

1. Вручную запустите workflow: **Actions → build-and-deploy → Run workflow → target: stage**
2. В логах должно быть: `Pre-flight OK`, `Phase 1: ассеты`, `Phase 2: HTML`
3. Откройте `https://catalog-mvp.storage.yandexcloud.net/проекты`

## 5. Ротация ключей (периодически)

1. Создайте новую пару ключей в Yandex Cloud
2. Обновите оба секрета в GitHub
3. Удалите старый ключ в Yandex Cloud

## Почему не `yc storage s3api` в CI

Workflow использует чистый `@aws-sdk/client-s3` — не требует установки Yandex CLI,
проверяет checksum'ы (ETag) и работает на любом runner'е без дополнительных шагов.
