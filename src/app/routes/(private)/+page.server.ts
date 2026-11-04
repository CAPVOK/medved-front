import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Своей главной пока нет: врач начинает работу со списка пациентов.
export const load: PageServerLoad = () => redirect(307, '/patients');
