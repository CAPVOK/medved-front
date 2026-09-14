# medved-front

SvelteKit frontend, scaffolded with [`sv`](https://github.com/sveltejs/cli):

```sh
npx sv@0.17.0 create --template minimal --types ts --add prettier eslint vitest="usages:unit,component" tailwindcss="plugins:none" ai-tools="ide:claude-code+delivery:plugin" --install npm medved-front
```

## Architecture

Follows [Feature-Sliced Design](https://feature-sliced.design) (FSD v2.1) — see [ADR-0001](docs/adr/0001-feature-sliced-design.md).

```
src/
  app/       ← SvelteKit routing (src/app/routes), global styles, assets
  pages/     ← route-level composition (one slice per route)
  shared/    ← UI kit (shadcn-svelte components), utils — no business logic
```

`features/`, `entities/`, and `widgets/` are added only when the extraction rule holds — see `.agents/skills/feature-sliced-design`. No `$lib` alias; cross-layer imports use `@/*`.

## UI components

[shadcn-svelte](https://shadcn-svelte.com) (config in `components.json`) with [Phosphor Icons](https://phosphoricons.com) — see [ADR-0002](docs/adr/0002-shadcn-svelte.md).

## API client

TypeScript client generated from the backend's OpenAPI schema — see [ADR-0003](docs/adr/0003-api-client-codegen.md). Copy `.env.example` to `.env`, then with `medved-back` running (`npm run start:dev`, port 3000):

```sh
npm run api:generate
```

## Developing

```sh
npm run dev
```

## Building

```sh
npm run build
```

Preview with `npm run preview`. May need a [deployment adapter](https://svelte.dev/docs/kit/adapters).
