import { describe, expect, it } from 'vitest';
import { ApiProblem, request, toProblem } from './problem';

const ok = (data: unknown, status = 200) => ({ data, response: new Response(null, { status }) });

const failed = (status: number, error: unknown) => ({
	error,
	response: new Response(null, { status })
});

describe('request', () => {
	it('returns the data of a successful response', async () => {
		await expect(request('Не удалось', async () => ok({ id: '1' }))).resolves.toEqual({ id: '1' });
	});

	it('accepts an empty successful response', async () => {
		await expect(request('Не удалось', async () => ok(undefined, 204))).resolves.toBeUndefined();
	});

	it('pairs the action with the reason given by the backend', async () => {
		const problem = await request('Не удалось загрузить пациента', async () =>
			failed(404, { error: { code: 'PATIENT_NOT_FOUND', message: 'Пациент не найден.' } })
		).catch((error: unknown) => error);

		expect(problem).toBeInstanceOf(ApiProblem);
		expect(problem).toMatchObject({
			title: 'Не удалось загрузить пациента',
			detail: 'Пациент не найден.',
			code: 'PATIENT_NOT_FOUND'
		});
	});

	it('collects validation messages by field', async () => {
		const problem = await request('Не удалось сохранить', async () =>
			failed(400, {
				error: {
					code: 'VALIDATION_FAILED',
					message: 'Проверьте поля формы.',
					details: [{ field: 'fullName', code: 'REQUIRED', message: 'Укажите имя.' }]
				}
			})
		).catch((error: unknown) => error);

		expect(problem).toMatchObject({ fieldErrors: { fullName: 'Укажите имя.' } });
	});

	it('explains a failure without a backend body neutrally', async () => {
		const problem = await request('Не удалось', async () => failed(502, '<html>')).catch(
			(error: unknown) => error
		);

		expect(problem).toMatchObject({ detail: 'Сервер не ответил по существу. Попробуйте позже.' });
	});

	it('blames the connection when no response arrived', async () => {
		const problem = await request('Не удалось', async () => ({
			error: new TypeError('Failed to fetch')
		})).catch((error: unknown) => error);

		expect(problem).toMatchObject({
			detail: 'Не удалось связаться с сервером. Проверьте подключение к интернету.'
		});
	});

	it('lets a cancelled request through as an abort', async () => {
		const abort = new DOMException('aborted', 'AbortError');

		await expect(request('Не удалось', async () => ({ error: abort }))).rejects.toBe(abort);
	});
});

describe('toProblem', () => {
	it('keeps an ApiProblem and wraps anything else', () => {
		const problem = new ApiProblem('Не удалось', 'Причина.');

		expect(toProblem(problem, 'Другое')).toBe(problem);
		expect(toProblem(new Error('boom'), 'Не удалось')).toMatchObject({
			title: 'Не удалось',
			detail: 'Что-то пошло не так. Попробуйте ещё раз.'
		});
	});
});
