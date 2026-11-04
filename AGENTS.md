# Frontend agent guidelines

## Sources of truth

- Name things as [`../medved-back/GLOSSARY.md`](../medved-back/GLOSSARY.md)
  names them. The domain lives in the backend repository; this one has no
  glossary of its own.
- Read the relevant records in [`docs/adr/`](docs/adr/) before changing a
  decision they already cover. Project-wide decisions live in
  `../medved-back/docs/adr/`.
- An accepted ADR stays as written. Changing a decision means a new ADR that
  references the previous one, recorded as part of the same change.
- Record a decision only when it is hard to reverse, surprising without
  context, and the result of a real trade-off. Keep it to a few paragraphs.

## Structure

- Follow Feature-Sliced Design v2.1: layers are `app/`, `pages/`, `shared/`.
  See `.agents/skills/feature-sliced-design`.
- Add `widgets/`, `features/`, or `entities/` when the extraction rule holds:
  used in several places now, its own reason to change, focused responsibility.
- Import across layers through `@/*` and a slice's `index.ts`.
- Keep files under `app/routes/**` as thin wrappers that render a component
  from `pages/<slice>`.
- Put pages that are reachable without a session under `app/routes/(public)/`;
  everything else goes under `(private)` and is closed by default.
- Generate API types with `npm run api:generate` and leave
  `src/shared/api/generated/` untouched by hand.

## Design

- Pages and layouts are smart: state and handlers live in `model/*.svelte.ts`,
  markup only composes components and carries no `class` (ESLint enforces
  it). Presentation lives in dumb components that take props and callbacks
  and style themselves with a scoped `<style>`
  ([ADR-0005](docs/adr/0005-smart-pages-dumb-components.md)).
- Tailwind classes appear only in generated shadcn code. Own CSS uses the
  theme's custom properties (`var(--muted-foreground)`), never raw colors, so
  `src/app/styles/layout.css` stays the only place that defines the look.
  Brief and design exports live in [`docs/design/`](docs/design/).
- Build from shadcn components (`Field`, `Card`, `Table`, `Alert`) before
  writing styled markup by hand.

## Data and errors

- Load what a page shows in the browser: a `Query` or `CursorList` from
  `shared/lib` started with `loadOnMount`. Server code is only the session
  gate in `hooks.server.ts` and the user in the `(private)` layout
  ([ADR-0006](docs/adr/0006-client-side-data.md)).
- Run API calls through `request()` from `shared/api/problem`. Its title says
  what failed in this place; the backend's `message` is the reason and is
  shown as is.
- Mutations report the outcome with `notifySuccess` / `notifyProblem`;
  field violations go next to the fields. A failed read shows `ProblemAlert`
  with retry where the data would be, without a toast.

## Code style

- Let the code say what it does. Comment only what the code cannot: a
  non-obvious constraint, a trap someone would otherwise walk into, the reason
  behind a choice that looks wrong. A comment that restates the next line
  earns nothing and goes stale.
- Keep anything other files import from a component besides the component
  itself (variants, types, helpers) in a `.ts` file next to it, not in
  `<script module>`. Type-aware ESLint reads `.svelte` imports through an
  ambient stub that has only a default export, so such names turn into error
  types and trip `no-unsafe-*`; `svelte-check` doesn't notice. `shadcn-svelte
add` generates such exports — move them out after generating (see
  `shared/ui/button`).

## Safety and verification

- Treat the backend as the access boundary. Permission checks here serve UX;
  the backend repeats every one of them.
- Let the session stay in its HttpOnly cookie, read only by the server hook.
- Keep medical data, names, credentials, and tokens out of logs, URLs, and
  error messages.
- Run the repository's existing lint, check, and test scripts after changes.
