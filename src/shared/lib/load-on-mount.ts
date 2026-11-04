import { onMount } from 'svelte';

/**
 * Данные страниц грузит браузер, а не SSR (ADR-0006): запрос уходит после
 * монтирования и отменяется, если страницу закрыли раньше ответа.
 */
export function loadOnMount(source: { load: () => Promise<void>; abort: () => void }): void {
	onMount(() => {
		void source.load();
		return source.abort;
	});
}
