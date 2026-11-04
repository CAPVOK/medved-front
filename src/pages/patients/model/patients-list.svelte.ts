import {
	patientsControllerFindAll,
	patientsControllerSearch,
	type PatientResponseDto
} from '@/shared/api/generated';
import { CursorList, type FetchPage } from '@/shared/lib/cursor-list.svelte';

const SEARCH_DELAY_MS = 300;

/**
 * Имя ищется через `POST /patients/search`, а не query-строкой: имя пациента
 * не должно попадать в URL (ADR-0014 в `medved-back`). По той же причине
 * запрос поиска живёт только в состоянии страницы.
 */
const fetchPatientsPage: FetchPage<PatientResponseDto, string> = async ({
	filter,
	cursor,
	signal
}) =>
	filter
		? patientsControllerSearch({ body: { query: filter, cursor }, signal })
		: patientsControllerFindAll({ query: { cursor }, signal });

export class PatientsList {
	query = $state('');
	readonly list = new CursorList('Не удалось загрузить пациентов', fetchPatientsPage, '');

	#timer: ReturnType<typeof setTimeout> | undefined;

	search = (query: string): void => {
		this.query = query;
		clearTimeout(this.#timer);
		this.#timer = setTimeout(() => {
			const filter = query.trim();
			if (filter !== this.list.filter) void this.list.setFilter(filter);
		}, SEARCH_DELAY_MS);
	};
}
