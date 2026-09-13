# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.17.0 create --template minimal --types ts --add prettier eslint vitest="usages:unit,component" tailwindcss="plugins:none" ai-tools="ide:claude-code+delivery:plugin" --install npm medved-front
```

## Architecture

This project follows [Feature-Sliced Design](https://feature-sliced.design) (FSD v2.1). SvelteKit's file-based routing lives at `src/app/routes` (configured via `files.routes` in `svelte.config.js`) so that `src/pages` is free for the FSD `pages` layer. Routes are thin wrappers that render a page component from `src/pages/<slice>`.

```
src/
  app/       ← SvelteKit routing (src/app/routes), global styles, assets
  pages/     ← route-level composition (one slice per route)
  shared/    ← UI kit (shadcn-svelte components), utils — no business logic
```

`features/`, `entities/`, and `widgets/` are added only when the extraction rule holds (code reused across pages, with a focused, independently-changing responsibility) — see `.agents/skills/feature-sliced-design` for the full methodology.

There is no `$lib` alias in this project; cross-layer imports use the `@/*` alias (e.g. `@/shared/ui/button`).

## UI components

This project uses [shadcn-svelte](https://shadcn-svelte.com) for UI components (config in `components.json`) with [Phosphor Icons](https://phosphoricons.com) ([`phosphor-svelte`](https://www.npmjs.com/package/phosphor-svelte)) as the icon library.

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
