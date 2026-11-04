/**
 * Полных лет на дату `today`. Дата рождения — строка `YYYY-MM-DD`, сравнивается
 * по календарным числам без перевода в `Date`, чтобы часовой пояс браузера не
 * сдвинул день рождения.
 */
export function ageOn(birthDate: string, today: Date): number {
	const [year, month, day] = birthDate.split('-').map(Number);
	const thisMonth = today.getMonth() + 1;
	const hadBirthday = thisMonth > month || (thisMonth === month && today.getDate() >= day);

	return today.getFullYear() - year - (hadBirthday ? 0 : 1);
}

/** «1 год», «3 года», «11 лет», «21 год». */
export function formatAge(years: number): string {
	const lastTwo = years % 100;
	const last = years % 10;
	const word =
		lastTwo >= 11 && lastTwo <= 14
			? 'лет'
			: last === 1
				? 'год'
				: last >= 2 && last <= 4
					? 'года'
					: 'лет';

	return `${years} ${word}`;
}

/** Инициалы для аватара: первые буквы двух первых слов имени. */
export function initialsOf(fullName: string): string {
	return fullName
		.split(/[\s-]+/)
		.filter(Boolean)
		.slice(0, 2)
		.map((word) => word.charAt(0).toUpperCase())
		.join('');
}
