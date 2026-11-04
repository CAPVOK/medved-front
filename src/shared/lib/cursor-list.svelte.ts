import type { ApiProblem } from '@/shared/api/problem';
import { isAbort, request, toProblem, type SdkResult } from '@/shared/api/problem';

/** Страница списка по контракту бэкенда: `nextCursor` равен `null` на последней. */
export interface CursorPage<T> {
	items: T[];
	nextCursor: string | null;
}

export type FetchPage<T, F> = (request: {
	filter: F;
	cursor: string | undefined;
	signal: AbortSignal;
}) => Promise<SdkResult<CursorPage<T>>>;

/**
 * Список с курсорной пагинацией: страницы только дописываются в конец, смена
 * фильтра начинает список заново. Номеров страниц нет, потому что бэкенд не
 * считает общее число записей (ADR-0013 в `medved-back`).
 *
 * Новый запрос отменяет предыдущий: иначе медленный ответ на старый фильтр
 * пришёл бы последним и перетёр результат нового.
 */
export class CursorList<T, F> {
	items = $state.raw<T[]>([]);
	nextCursor = $state<string | null>(null);
	filter: F;
	/** `reset` — грузится первая страница по фильтру, `more` — следующая. */
	loading = $state<'idle' | 'reset' | 'more'>('idle');
	/** Первая страница ещё не приходила: пустой список пока ничего не значит. */
	loaded = $state(false);
	problem = $state.raw<ApiProblem | null>(null);

	readonly #title: string;
	readonly #fetchPage: FetchPage<T, F>;
	#controller: AbortController | null = null;
	#lastCursor: string | undefined;

	/** `title` — что не удалось, если страница не загрузится. */
	constructor(title: string, fetchPage: FetchPage<T, F>, filter: NoInfer<F>) {
		this.#title = title;
		this.#fetchPage = fetchPage;
		this.filter = $state(filter);
	}

	get hasMore(): boolean {
		return this.nextCursor !== null;
	}

	load = async (): Promise<void> => {
		await this.#load(undefined);
	};

	setFilter = async (filter: F): Promise<void> => {
		this.filter = filter;
		await this.#load(undefined);
	};

	loadMore = async (): Promise<void> => {
		if (this.nextCursor === null || this.loading !== 'idle') return;
		await this.#load(this.nextCursor);
	};

	retry = async (): Promise<void> => {
		await this.#load(this.#lastCursor);
	};

	abort = (): void => {
		this.#controller?.abort();
	};

	async #load(cursor: string | undefined): Promise<void> {
		this.#controller?.abort();
		const controller = new AbortController();
		this.#controller = controller;
		this.#lastCursor = cursor;
		this.loading = cursor === undefined ? 'reset' : 'more';
		this.problem = null;

		try {
			const page = await request(this.#title, async () =>
				this.#fetchPage({ filter: this.filter, cursor, signal: controller.signal })
			);
			if (controller.signal.aborted) return;
			this.items = cursor === undefined ? page.items : [...this.items, ...page.items];
			this.nextCursor = page.nextCursor;
			this.loaded = true;
		} catch (error) {
			if (controller.signal.aborted || isAbort(error)) return;
			this.problem = toProblem(error, this.#title);
		} finally {
			if (this.#controller === controller) {
				this.#controller = null;
				this.loading = 'idle';
			}
		}
	}
}
