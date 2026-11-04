import { getContext, setContext } from 'svelte';

/** Звено пути над страницей. Последнее — текущая страница, без ссылки. */
export interface Crumb {
	label: string;
	href?: string;
}

const KEY = Symbol('breadcrumbs');

class BreadcrumbTrail {
	items = $state.raw<Crumb[]>([]);
}

/** Layout заводит путь, который показывает над страницей и заполняют сами страницы. */
export function provideBreadcrumbs(): BreadcrumbTrail {
	return setContext(KEY, new BreadcrumbTrail());
}

/**
 * Страница задаёт свой путь. Функция перечитывается при смене данных: имя
 * пациента приходит позже самой страницы.
 */
export function useBreadcrumbs(crumbs: () => Crumb[]): void {
	const trail = getContext<BreadcrumbTrail>(KEY);
	$effect.pre(() => {
		const own = crumbs();
		trail.items = own;
		// При переходе новая страница может успеть задать путь раньше, чем
		// уходящая уберёт свой: чужой путь не трогаем.
		return () => {
			if (trail.items === own) trail.items = [];
		};
	});
}
