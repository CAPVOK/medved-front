---
status: accepted
date: 2026-09-14
---

# shadcn-svelte как UI-кит

Нужен компонентный UI-кит и темизация light/dark для SvelteKit на Tailwind v4.
Принят shadcn-svelte: он копирует исходники компонентов в проект, а не
устанавливает их зависимостью. Конфигурация — `components.json`, пресет `luma`,
base color `taupe`, иконки Phosphor; тема — CSS custom properties в
`app/styles/layout.css`, переключение через `mode-watcher`.

Headless-примитивы (Bits UI, Melt UI) со своим CSS дали бы полный контроль, но
это медленный путь к приличному виду; они остаются доступны для отдельных
компонентов, поскольку shadcn-svelte построен поверх Bits UI. Готовые системы
с собственным визуальным языком (Carbon, Material) потребовали бы больше
усилий на перекраску под свой бренд, чем адаптация темы shadcn.

Цена: компоненты — vendored-код, обновления стиля не подтягиваются по semver
и требуют повторной генерации. Tailwind становится обязательной зависимостью
всего UI. CLI не знает про FSD: алиас указывает в `shared/ui`, но раскладка
по `shared/ui/<component>/` после генерации — ручной шаг
([ADR-0001](0001-feature-sliced-design.md)).
