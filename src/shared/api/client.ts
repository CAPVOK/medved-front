import { createClient, createConfig, type Client } from './generated/client';
import { client as defaultClient } from './generated/client.gen';

/**
 * Points the default (browser-side) generated client at the backend. Call once, e.g. from
 * the root `+layout.ts`, before any generated SDK function is used without an explicit
 * `client` option.
 */
export function configureApiClient(baseUrl: string): void {
	defaultClient.setConfig({ baseUrl });
}

/**
 * Creates a client bound to a specific `fetch` — pass SvelteKit's `event.fetch` in `load`
 * functions and form actions instead of using the default client. SvelteKit's `fetch`
 * forwards cookies/credentials correctly during SSR and lets SvelteKit dedupe/inline the
 * request into the initial HTML; the global `fetch` does neither.
 *
 * Generated SDK functions accept this via their `client` option:
 * `patientsControllerFindAll({ client: createServerApiClient(event.fetch, baseUrl) })`.
 */
export function createServerApiClient(fetch: typeof globalThis.fetch, baseUrl: string): Client {
	return createClient(createConfig({ baseUrl, fetch }));
}
