import { error, redirect, type Handle } from '@sveltejs/kit';
import { identityControllerMe } from '@/shared/api/generated';
import { serverIdentityClient } from '@/shared/api/server';
import {
	CHANGE_PASSWORD_PATH,
	LOGIN_PATH,
	isPublicRoute,
	loginPathFor,
	returnPathFrom
} from '@/shared/auth';

function sessionCookie(
	cookies: Parameters<Handle>[0]['event']['cookies'],
	secure: boolean
): string {
	const name = secure ? '__Host-medved-session' : 'medved-session';
	const value = cookies.get(name);
	return value && /^[\w-]{43}$/.test(value) ? `${name}=${value}` : '';
}

export const handle: Handle = async ({ event, resolve }) => {
	const cookie = sessionCookie(event.cookies, event.url.protocol === 'https:');
	event.locals.user = null;
	if (cookie) {
		let result;
		try {
			result = await identityControllerMe({ client: serverIdentityClient(cookie) });
		} catch {
			error(503, 'Сервис временно недоступен. Попробуйте позже.');
		}
		if (result.data) event.locals.user = result.data;
		else if (result.response?.status !== 401)
			error(503, 'Не удалось проверить сессию. Попробуйте позже.');
	}
	const user = event.locals.user;
	const path = event.url.pathname;
	// Проверка живёт здесь, а не в load страниц: иначе каждая новая страница
	// заново решала бы, нужна ли ей сессия, и однажды решила бы неправильно.
	const isPublic = isPublicRoute(event.route.id);
	if (!user) {
		if (!isPublic) redirect(303, loginPathFor(event.url));
	} else if (user.mustChangePassword) {
		if (!isPublic && path !== CHANGE_PASSWORD_PATH) redirect(303, CHANGE_PASSWORD_PATH);
	} else if (path === LOGIN_PATH) {
		redirect(303, returnPathFrom(event.url));
	}
	const response = await resolve(event);
	// Приватный ответ содержит данные пользователя и не должен осесть ни в
	// браузерном, ни в промежуточном кеше; публичные страницы безличны.
	if (!isPublic) response.headers.set('Cache-Control', 'no-store');
	response.headers.set('Referrer-Policy', 'same-origin');
	return response;
};
