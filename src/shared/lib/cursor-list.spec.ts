import { describe, expect, it, vi } from 'vitest';
import { CursorList, type CursorPage, type FetchPage } from './cursor-list.svelte';

const page = (items: number[], nextCursor: string | null) => ({
	data: { items, nextCursor } satisfies CursorPage<number>,
	response: new Response(null, { status: 200 })
});

const failed = (message: string) => ({
	error: { error: { code: 'BAD_CURSOR', message } },
	response: new Response(null, { status: 400 })
});

function deferred<T>() {
	let resolve!: (value: T) => void;
	const promise = new Promise<T>((res) => {
		resolve = res;
	});
	return { promise, resolve };
}

async function loadedList(fetchPage: FetchPage<number, string>, filter = '') {
	const list = new CursorList('Не удалось загрузить', fetchPage, filter);
	await list.load();
	return list;
}

describe('CursorList', () => {
	it('is not loaded until the first page arrives', async () => {
		const list = new CursorList<number, string>('Не удалось загрузить', vi.fn(), '');
		expect(list.loaded).toBe(false);
	});

	it('loads the first page with the current filter', async () => {
		const fetchPage = vi.fn<FetchPage<number, string>>(async () => page([1, 2], 'c2'));
		const list = await loadedList(fetchPage, 'ol');

		expect(fetchPage).toHaveBeenCalledWith(
			expect.objectContaining({ filter: 'ol', cursor: undefined })
		);
		expect(list.items).toEqual([1, 2]);
		expect(list.loaded).toBe(true);
		expect(list.hasMore).toBe(true);
	});

	it('appends the next page using the cursor of the previous one', async () => {
		const fetchPage = vi
			.fn<FetchPage<number, string>>()
			.mockResolvedValueOnce(page([1, 2], 'c2'))
			.mockResolvedValueOnce(page([3], null));
		const list = await loadedList(fetchPage);

		await list.loadMore();

		expect(fetchPage.mock.calls[1][0].cursor).toBe('c2');
		expect(list.items).toEqual([1, 2, 3]);
		expect(list.hasMore).toBe(false);
	});

	it('starts over from the first page when the filter changes', async () => {
		const fetchPage = vi
			.fn<FetchPage<number, string>>()
			.mockResolvedValueOnce(page([1, 2], 'c2'))
			.mockResolvedValueOnce(page([7], null));
		const list = await loadedList(fetchPage);

		await list.setFilter('ol');

		expect(fetchPage.mock.calls[1][0]).toMatchObject({ filter: 'ol', cursor: undefined });
		expect(list.items).toEqual([7]);
	});

	it('drops a response that a newer request has superseded', async () => {
		const slow = deferred<ReturnType<typeof page>>();
		const fetchPage = vi
			.fn<FetchPage<number, string>>()
			.mockImplementationOnce(async () => slow.promise)
			.mockImplementationOnce(async () => page([9], null));
		const list = new CursorList<number, string>('Не удалось загрузить', fetchPage, '');

		const stale = list.setFilter('o');
		await list.setFilter('ol');
		slow.resolve(page([5], null));
		await stale;

		expect(list.items).toEqual([9]);
		expect(fetchPage.mock.calls[0][0].signal.aborted).toBe(true);
	});

	it('keeps loaded items and explains the failure', async () => {
		const fetchPage = vi
			.fn<FetchPage<number, string>>()
			.mockResolvedValueOnce(page([1, 2], 'c2'))
			.mockResolvedValueOnce(failed('Ссылка на страницу устарела.'));
		const list = await loadedList(fetchPage);

		await list.loadMore();

		expect(list.problem).toMatchObject({
			title: 'Не удалось загрузить',
			detail: 'Ссылка на страницу устарела.'
		});
		expect(list.items).toEqual([1, 2]);
	});

	it('repeats the failed request on retry', async () => {
		const fetchPage = vi
			.fn<FetchPage<number, string>>()
			.mockResolvedValueOnce(page([1, 2], 'c2'))
			.mockResolvedValueOnce({ error: new TypeError('Failed to fetch') })
			.mockResolvedValueOnce(page([3], null));
		const list = await loadedList(fetchPage);

		await list.loadMore();
		await list.retry();

		expect(fetchPage.mock.calls[2][0].cursor).toBe('c2');
		expect(list.items).toEqual([1, 2, 3]);
		expect(list.problem).toBeNull();
	});
});
