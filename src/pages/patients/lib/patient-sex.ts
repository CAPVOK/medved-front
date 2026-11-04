import type { PatientResponseDto } from '@/shared/api/generated';

type Sex = PatientResponseDto['sex'];

/** Подписи медицинского пола для интерфейса. */
export const SEX_LABELS: Record<Sex, string> = {
	male: 'Мужской',
	female: 'Женский',
	unknown: 'Неизвестно'
};

export const SEX_OPTIONS = Object.entries(SEX_LABELS) as [Sex, string][];

/**
 * Дата рождения приходит как `YYYY-MM-DD` и выводится без разбора в `Date`:
 * конструктор привязал бы её к полуночи в часовом поясе браузера и у части
 * пользователей показал бы предыдущий день.
 */
export function formatBirthDate(birthDate: string): string {
	const [year, month, day] = birthDate.split('-');

	return `${day}.${month}.${year}`;
}
