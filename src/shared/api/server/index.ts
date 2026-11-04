import { env } from '$env/dynamic/private';
import { createClient, createConfig } from '../generated/client';

export function apiOrigin(): string {
	const url = new URL(env.API_INTERNAL_ORIGIN || 'http://127.0.0.1:3000');
	if (
		!['http:', 'https:'].includes(url.protocol) ||
		url.username ||
		url.password ||
		url.pathname !== '/' ||
		url.search ||
		url.hash
	) {
		throw new Error('Invalid API_INTERNAL_ORIGIN');
	}
	return url.origin;
}

export function serverIdentityClient(cookie: string) {
	return createClient(
		createConfig({ baseUrl: apiOrigin(), headers: { cookie }, redirect: 'error' })
	);
}
