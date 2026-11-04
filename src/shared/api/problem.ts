import type { ErrorResponseBody } from './generated';

/**
 * Отказ запроса в виде, готовом к показу: `title` — что не удалось, его пишет
 * фронтенд под конкретное действие; `detail` — почему, текст бэкенда. Бэкенд
 * пишет `message` для пользователя и на русском (ADR-0006 в `medved-back`),
 * поэтому фронтенд показывает его как есть и словаря сообщений не держит.
 */
export class ApiProblem extends Error {
	constructor(
		readonly title: string,
		readonly detail: string,
		readonly code?: string,
		/** Нарушения валидации по полям: `{ fullName: 'текст' }`. */
		readonly fieldErrors: Record<string, string> = {}
	) {
		super(title);
	}
}

const OFFLINE = 'Не удалось связаться с сервером. Проверьте подключение к интернету.';
const NO_EXPLANATION = 'Сервер не ответил по существу. Попробуйте позже.';
const UNEXPECTED = 'Что-то пошло не так. Попробуйте ещё раз.';

export interface SdkResult<T> {
	data?: T;
	error?: unknown;
	response?: Response;
}

export const isAbort = (error: unknown): boolean =>
	error instanceof DOMException && error.name === 'AbortError';

/**
 * Выполняет вызов сгенерированного клиента и возвращает данные успешного
 * ответа. Отказ превращается в `ApiProblem`, отмена запроса пробрасывается
 * как `AbortError`, чтобы вызывающий код молча её проигнорировал.
 */
export async function request<T>(title: string, call: () => Promise<SdkResult<T>>): Promise<T> {
	const result = await call();
	if (result.response?.ok) return result.data as T;

	if (!result.response) {
		if (isAbort(result.error)) throw result.error;
		throw new ApiProblem(title, OFFLINE);
	}

	const body = (result.error as Partial<ErrorResponseBody> | undefined)?.error;
	const fieldErrors = Object.fromEntries(
		(body?.details ?? []).map((detail) => [detail.field, detail.message])
	);
	throw new ApiProblem(title, body?.message ?? NO_EXPLANATION, body?.code, fieldErrors);
}

/** Любая ошибка в `ApiProblem`: непредвиденная получает нейтральное пояснение. */
export function toProblem(error: unknown, title: string): ApiProblem {
	return error instanceof ApiProblem ? error : new ApiProblem(title, UNEXPECTED);
}
