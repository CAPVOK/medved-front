import { browser } from '$app/environment';
import { authRedirectFor } from '@/shared/auth';
import { client as defaultClient } from './generated/client.gen';

/**
 * Отказы, связанные с сессией, разбираются в одном месте: иначе каждая
 * страница повторяла бы проверку кода ошибки и рано или поздно расходилась.
 */
async function browserFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
	const response = await globalThis.fetch(input, init);
	if (response.status !== 401 && response.status !== 403) return response;

	const body = (await response
		.clone()
		.json()
		.catch(() => null)) as { error?: { code?: string } } | null;
	const target = authRedirectFor(body?.error?.code, new URL(window.location.href));
	if (target) window.location.replace(target);
	return response;
}

export function configureApiClient(): void {
	if (!browser) return;
	defaultClient.setConfig({
		baseUrl: '',
		credentials: 'same-origin',
		headers: { 'X-Medved-Request': '1' },
		fetch: browserFetch
	});
}
