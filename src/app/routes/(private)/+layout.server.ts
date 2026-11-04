import { redirect } from '@sveltejs/kit';
import { loginPathFor } from '@/shared/auth';
import type { LayoutServerLoad } from './$types';

/**
 * Серверный load на всей приватной группе решает две задачи.
 *
 * Во-первых, он заставляет каждую клиентскую навигацию внутри группы сходить
 * на сервер за данными, а значит — пройти проверку сессии в `hooks.server.ts`.
 * Страница без собственного server load иначе отрисовалась бы по устаревшему
 * клиентскому состоянию.
 *
 * Во-вторых, он сужает тип: ниже по дереву `data.user` уже не nullable.
 */
export const load: LayoutServerLoad = ({ locals, url }) => {
	if (!locals.user) redirect(303, loginPathFor(url));
	return { user: locals.user };
};
