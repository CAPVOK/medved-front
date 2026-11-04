export const LOGIN_PATH = '/login';
export const CHANGE_PASSWORD_PATH = '/change-password';
const RETURN_PARAM = 'redirectTo';

/** Группа роутов `src/app/routes/(public)/…` — страницы, открытые без сессии. */
const PUBLIC_GROUP = '(public)';

/**
 * Доступ к странице определяет её группа роутов, а не список путей: файловая
 * структура — единственный источник правды, поэтому новая страница закрыта
 * по умолчанию и открыть её можно только осознанно, положив в `(public)`.
 *
 * Несуществующий роут (`route.id === null`) тоже считается закрытым: иначе
 * аноним по коду ответа отличал бы существующие страницы от несуществующих.
 */
export function isPublicRoute(routeId: string | null | undefined): boolean {
	return routeId?.split('/').includes(PUBLIC_GROUP) ?? false;
}

/**
 * Только внутренний путь: значение приходит из URL, поэтому `//evil.example`
 * или `https://evil.example` превратили бы вход в open redirect.
 */
function isInternalPath(value: string): boolean {
	return /^\/(?![/\\])/.test(value);
}

/** Путь входа, сохраняющий текущую страницу для возврата после логина. */
export function loginPathFor(url: URL): string {
	const target = `${url.pathname}${url.search}`;
	if (!isInternalPath(target) || url.pathname === LOGIN_PATH) return LOGIN_PATH;
	return `${LOGIN_PATH}?${RETURN_PARAM}=${encodeURIComponent(target)}`;
}

/** Куда вернуть пользователя после успешного входа. */
export function returnPathFrom(url: URL): string {
	const target = url.searchParams.get(RETURN_PARAM);
	return target && isInternalPath(target) ? target : '/';
}

/**
 * Куда отправить браузер, получивший отказ от API. `null` — отказ не связан
 * с сессией (например, нехватка прав) и остаётся на обработке вызывающего кода.
 *
 * Текущий путь учитывается, чтобы ответ на самой странице входа или смены
 * пароля не вызывал повторную навигацию на неё же.
 */
export function authRedirectFor(code: string | undefined, current: URL): string | null {
	if (code === 'UNAUTHORIZED')
		return current.pathname === LOGIN_PATH ? null : loginPathFor(current);
	if (code === 'PASSWORD_CHANGE_REQUIRED')
		return current.pathname === CHANGE_PASSWORD_PATH ? null : CHANGE_PASSWORD_PATH;
	return null;
}
