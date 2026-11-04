import type { ApiProblem } from '@/shared/api/problem';
import { isAbort, request, toProblem, type SdkResult } from '@/shared/api/problem';

/** Одна запись с бэкенда: данные, отказ и повтор. */
export class Query<T> {
	data = $state.raw<T | undefined>(undefined);
	problem = $state.raw<ApiProblem | null>(null);
	loading = $state(false);

	readonly #title: string;
	readonly #fetch: (signal: AbortSignal) => Promise<SdkResult<T>>;
	#controller: AbortController | null = null;

	/** `title` — что не удалось, если запись не загрузится. */
	constructor(title: string, fetch: (signal: AbortSignal) => Promise<SdkResult<T>>) {
		this.#title = title;
		this.#fetch = fetch;
	}

	load = async (): Promise<void> => {
		this.#controller?.abort();
		const controller = new AbortController();
		this.#controller = controller;
		this.loading = true;
		this.problem = null;

		try {
			const data = await request(this.#title, async () => this.#fetch(controller.signal));
			if (!controller.signal.aborted) this.data = data;
		} catch (error) {
			if (controller.signal.aborted || isAbort(error)) return;
			this.problem = toProblem(error, this.#title);
		} finally {
			if (this.#controller === controller) {
				this.#controller = null;
				this.loading = false;
			}
		}
	};

	abort = (): void => {
		this.#controller?.abort();
	};
}
