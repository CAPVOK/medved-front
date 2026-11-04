import { describe, expect, it, vi } from 'vitest';
import { Query } from './query.svelte';

const ok = (data: unknown) => ({ data, response: new Response(null, { status: 200 }) });

describe('Query', () => {
	it('loads the data', async () => {
		const query = new Query('Не удалось загрузить пациента', async () => ok({ id: '1' }));

		await query.load();

		expect(query.data).toEqual({ id: '1' });
		expect(query.loading).toBe(false);
	});

	it('explains a failure with the reason from the backend', async () => {
		const query = new Query('Не удалось загрузить пациента', async () => ({
			error: { error: { code: 'PATIENT_NOT_FOUND', message: 'Пациент не найден.' } },
			response: new Response(null, { status: 404 })
		}));

		await query.load();

		expect(query.data).toBeUndefined();
		expect(query.problem).toMatchObject({
			title: 'Не удалось загрузить пациента',
			detail: 'Пациент не найден.'
		});
	});

	it('stays silent when the page is closed before the answer', async () => {
		const fetch = vi.fn(async (signal: AbortSignal) => {
			await new Promise((resolve) => setTimeout(resolve, 0));
			return signal.aborted
				? { error: new DOMException('aborted', 'AbortError') }
				: ok({ id: '1' });
		});
		const query = new Query('Не удалось загрузить пациента', fetch);

		const pending = query.load();
		query.abort();
		await pending;

		expect(query.problem).toBeNull();
		expect(query.data).toBeUndefined();
	});
});
