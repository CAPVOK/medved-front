# Medved — frontend

SvelteKit-клиент организатора медицинских данных. Backend живёт в отдельном
репозитории `medved-back`; общие решения и язык домена — его
[docs/adr/](../medved-back/docs/adr/) и
[GLOSSARY.md](../medved-back/GLOSSARY.md). Решения фронтенда —
[docs/adr/](docs/adr/), правила работы с кодом — [AGENTS.md](AGENTS.md).

## Быстрый старт

Сначала должен работать backend: в `medved-back` выполнить его быстрый старт
(включая `npm run db:seed`) и запустить `npm run start:dev` на порту 3000.
Затем здесь:

```sh
npm install
cp .env.example .env
npm run dev          # http://localhost:5173
```

Откроется страница входа. Email и пароль — те, что заданы в
`DEV_SEED_EMAIL`/`DEV_SEED_PASSWORD` в `.env` бэкенда. После входа доступен
список пациентов на `/patients`: поиск по имени, создание и изменение.

## Как устроен доступ к API

Браузер всегда обращается к `/api` текущего origin — отдельного публичного
адреса API нет. В development запросы проксирует Vite, в deployment — ingress.
Решение: [ADR-0004](docs/adr/0004-local-authentication.md).

- `API_INTERNAL_ORIGIN` — приватный адрес бэкенда, по умолчанию
  `http://127.0.0.1:3000`. Используется проксированием Vite и проверкой сессии
  в `hooks.server.ts`. В браузер никогда не попадает.
- На бэкенде `APP_ORIGIN` должен совпадать с адресом фронтенда, включая порт
  (по умолчанию `http://localhost:5173`), иначе изменяющие запросы получат 403.
- `PUBLIC_API_BASE_URL` больше не используется.

Сессия лежит в HttpOnly cookie: JavaScript её не читает и credentials не хранит.
`src/hooks.server.ts` проверяет сессию через `/auth/me` и пересылает в API
только эту cookie. Публичной регистрации и восстановления пароля нет — доступ
выдаёт оператор командой `npm run auth:manage -- create` на бэкенде.

## Клиент API

TypeScript-клиент генерируется из OpenAPI-схемы бэкенда и **коммитится**
в `src/shared/api/generated/`, поэтому сборка не зависит от живого API.
Решение: [ADR-0003](docs/adr/0003-api-client-codegen.md).

При запущенном бэкенде:

```sh
npm run api:generate
```

Запускать после каждого изменения HTTP-контракта. Руками сгенерированные файлы
не править.

## Скрипты

| Скрипт                 | Что делает                         |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | Dev-сервер с проксированием `/api` |
| `npm run build`        | Production-сборка                  |
| `npm run preview`      | Локальный просмотр сборки          |
| `npm run check`        | Проверка типов (`svelte-check`)    |
| `npm run lint`         | Prettier и ESLint                  |
| `npm run format`       | Автоформатирование                 |
| `npm test`             | Vitest: node-проект и браузерный   |
| `npm run api:generate` | Перегенерация клиента из OpenAPI   |

Тесты разделены на два проекта: `*.spec.ts` выполняются в node,
`*.svelte.spec.ts` — в браузере через Playwright.

## Архитектура

[Feature-Sliced Design](https://feature-sliced.design) v2.1 —
[ADR-0001](docs/adr/0001-feature-sliced-design.md).

```
src/
  app/       ← роутинг SvelteKit (src/app/routes), глобальные стили, ассеты
  pages/     ← композиция уровня маршрута (один слайс на маршрут)
  shared/    ← UI kit, API-клиент, auth-утилиты — без бизнес-логики
  hooks.server.ts ← проверка сессии и пересылка cookie в API
```

`features/`, `entities/` и `widgets/` добавляются только когда срабатывает
правило выделения — см. `.agents/skills/feature-sliced-design`. Алиаса `$lib`
нет, кросс-слойные импорты идут через `@/*`.

UI — [shadcn-svelte](https://shadcn-svelte.com) (конфигурация в
`components.json`) с [Phosphor Icons](https://phosphoricons.com),
[ADR-0002](docs/adr/0002-shadcn-svelte.md).

## Deployment

Один публичный HTTPS origin: `/api` уходит в Nest, остальное — в SvelteKit.
Adapter должен корректно определять публичный origin (для adapter-node —
переменная `ORIGIN`), иначе имя cookie сессии определится неверно. Подробности
и пример конфигурации nginx — в `medved-back/docs/authentication.md`.

Проект создан через [`sv`](https://github.com/sveltejs/cli).
