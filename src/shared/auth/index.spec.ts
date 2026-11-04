import { describe, expect, it } from 'vitest';
import { authRedirectFor, isPublicRoute, loginPathFor, returnPathFrom } from './index';

const url = (href: string) => new URL(href, 'http://localhost:5173');

describe('route access', () => {
	it.each([
		['/(public)/login', true],
		['/(public)/about', true],
		['/(public)/docs/[slug]', true],
		['/(private)', false],
		['/(private)/patients', false],
		['/public/login', false],
		[null, false]
	])('treats %s as public: %s', (routeId, expected) => {
		expect(isPublicRoute(routeId)).toBe(expected);
	});
});

describe('auth redirects', () => {
	it('keeps the requested page for the return after login', () => {
		expect(loginPathFor(url('/patients?page=2'))).toBe('/login?redirectTo=%2Fpatients%3Fpage%3D2');
		expect(loginPathFor(url('/login'))).toBe('/login');
	});

	it.each([
		['/login?redirectTo=%2Fpatients', '/patients'],
		['/login?redirectTo=%2F%2Fevil.example%2F', '/'],
		['/login?redirectTo=https%3A%2F%2Fevil.example', '/'],
		['/login?redirectTo=%2F%5Cevil.example', '/'],
		['/login?redirectTo=', '/'],
		['/login', '/']
	])('resolves the return path of %s to %s', (href, expected) => {
		expect(returnPathFrom(url(href))).toBe(expected);
	});

	it('sends an unauthenticated browser to login and keeps the page', () => {
		expect(authRedirectFor('UNAUTHORIZED', url('/patients-client'))).toBe(
			'/login?redirectTo=%2Fpatients-client'
		);
	});

	it('sends a browser with an initial password to the change form', () => {
		expect(authRedirectFor('PASSWORD_CHANGE_REQUIRED', url('/patients-client'))).toBe(
			'/change-password'
		);
	});

	it('does not navigate to the page the browser is already on', () => {
		expect(authRedirectFor('UNAUTHORIZED', url('/login'))).toBeNull();
		expect(authRedirectFor('PASSWORD_CHANGE_REQUIRED', url('/change-password'))).toBeNull();
	});

	it('leaves failures unrelated to the session to the caller', () => {
		expect(authRedirectFor('FORBIDDEN', url('/patients-client'))).toBeNull();
		expect(authRedirectFor(undefined, url('/patients-client'))).toBeNull();
	});
});
