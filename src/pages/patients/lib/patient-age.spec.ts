import { describe, expect, it } from 'vitest';
import { ageOn, formatAge, initialsOf } from './patient-age';

describe('ageOn', () => {
	const today = new Date(2026, 10, 4);

	it('counts the birthday that already passed this year', () => {
		expect(ageOn('1992-11-03', today)).toBe(34);
	});

	it('counts the birthday that falls on today', () => {
		expect(ageOn('1992-11-04', today)).toBe(34);
	});

	it('does not count the birthday still ahead this year', () => {
		expect(ageOn('1958-12-30', today)).toBe(67);
		expect(ageOn('1992-11-05', today)).toBe(33);
	});

	it('gives zero for a baby born this year', () => {
		expect(ageOn('2026-03-01', today)).toBe(0);
	});
});

describe('formatAge', () => {
	it.each([
		[0, '0 лет'],
		[1, '1 год'],
		[3, '3 года'],
		[5, '5 лет'],
		[11, '11 лет'],
		[14, '14 лет'],
		[21, '21 год'],
		[42, '42 года'],
		[111, '111 лет']
	])('%i → %s', (years, label) => {
		expect(formatAge(years)).toBe(label);
	});
});

describe('initialsOf', () => {
	it('takes the surname and the first name', () => {
		expect(initialsOf('Тестов Тест Тестович')).toBe('ТТ');
	});

	it('treats a double surname as two words', () => {
		expect(initialsOf('Константинопольская-Макетова Макета')).toBe('КМ');
	});

	it('copes with extra spaces and a single word', () => {
		expect(initialsOf('  иванов ')).toBe('И');
	});
});
