import { randomBytes } from 'node:crypto';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import type { Handle } from '@sveltejs/kit';

const mocks = vi.hoisted(() => ({ me: vi.fn() }));
vi.mock('@/shared/api/generated', () => ({ identityControllerMe: mocks.me }));
vi.mock('@/shared/api/server', () => ({
	apiOrigin: () => 'http://127.0.0.1:3000',
	serverIdentityClient: () => ({})
}));

import { handle } from './hooks.server';

type Event = Parameters<Handle>[0]['event'];

/** Какие `route.id` отдаёт SvelteKit для путей, встречающихся в тестах. */
const ROUTE_IDS: Record<string, string> = {
	'/': '/(private)',
	'/change-password': '/(private)/change-password',
	'/patients': '/(private)/patients',
	'/login': '/(public)/login'
};

function event(path: string, token?: string): Event {
	const url = new URL(path, 'http://localhost:5173');
	return {
		url,
		route: { id: ROUTE_IDS[url.pathname] ?? null },
		cookies: { get: (name: string) => (name === 'medved-session' ? token : undefined) },
		locals: { user: null }
	} as unknown as Event;
}

beforeEach(() => mocks.me.mockReset());

describe('server authentication', () => {
	it('redirects a protected page without a session and permits login', async () => {
		const resolve = vi.fn(async () => new Response('page'));
		await expect(handle({ event: event('/patients'), resolve })).rejects.toMatchObject({
			status: 303,
			location: '/login?redirectTo=%2Fpatients'
		});
		const response = await handle({ event: event('/login'), resolve });
		expect(response.headers.get('cache-control')).toBeNull();
		expect(mocks.me).not.toHaveBeenCalled();
	});

	it('serves a public page to an anonymous visitor', async () => {
		const resolve = vi.fn(async () => new Response('page'));
		const response = await handle({ event: event('/login'), resolve });
		expect(resolve).toHaveBeenCalledOnce();
		expect(response.headers.get('referrer-policy')).toBe('same-origin');
	});

	it('treats an unknown route as protected', async () => {
		await expect(handle({ event: event('/no-such-page'), resolve: vi.fn() })).rejects.toMatchObject(
			{ status: 303, location: '/login?redirectTo=%2Fno-such-page' }
		);
	});

	it('keeps a signed-in page out of caches', async () => {
		mocks.me.mockResolvedValue({ data: { mustChangePassword: false } });
		const resolve = vi.fn(async () => new Response('page'));
		const response = await handle({
			event: event('/', randomBytes(32).toString('base64url')),
			resolve
		});
		expect(response.headers.get('cache-control')).toBe('no-store');
	});

	it('returns a signed-in user to the page they asked for', async () => {
		mocks.me.mockResolvedValue({ data: { mustChangePassword: false } });
		const token = randomBytes(32).toString('base64url');
		await expect(
			handle({
				event: event('/login?redirectTo=%2Fpatients', token),
				resolve: vi.fn()
			})
		).rejects.toMatchObject({ status: 303, location: '/patients' });
	});

	it('ignores an external return path', async () => {
		mocks.me.mockResolvedValue({ data: { mustChangePassword: false } });
		const token = randomBytes(32).toString('base64url');
		await expect(
			handle({
				event: event('/login?redirectTo=https%3A%2F%2Fevil.example', token),
				resolve: vi.fn()
			})
		).rejects.toMatchObject({ status: 303, location: '/' });
	});

	it('requires password change before rendering a protected page', async () => {
		mocks.me.mockResolvedValue({ data: { mustChangePassword: true } });
		await expect(
			handle({ event: event('/', randomBytes(32).toString('base64url')), resolve: vi.fn() })
		).rejects.toMatchObject({ status: 303, location: '/change-password' });
	});

	it('does not treat API failure as logout', async () => {
		mocks.me.mockResolvedValue({ response: { status: 503 } });
		await expect(
			handle({ event: event('/', randomBytes(32).toString('base64url')), resolve: vi.fn() })
		).rejects.toMatchObject({ status: 503 });
	});
});
