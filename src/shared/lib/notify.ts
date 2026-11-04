import { toast } from 'svelte-sonner';
import type { ApiProblem } from '@/shared/api/problem';
import { authRedirectFor } from '@/shared/auth';

export function notifySuccess(title: string): void {
	toast.success(title);
}

/**
 * Тост об отказе: что не удалось и почему. Отказ по сессии не показывается:
 * браузерный клиент уже уводит на вход или на смену пароля.
 */
export function notifyProblem(problem: ApiProblem): void {
	if (authRedirectFor(problem.code, new URL(window.location.href))) return;
	toast.error(problem.title, { description: problem.detail });
}
