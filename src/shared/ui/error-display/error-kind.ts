import {
	CompassIcon,
	GhostIcon,
	LockIcon,
	ProhibitIcon,
	WarningOctagonIcon,
	WifiSlashIcon
} from 'phosphor-svelte';
import type { Component } from 'svelte';

/** Well-known error kinds this component knows how to present. Anything else falls back to `generic`. */
export type ErrorKind =
	'not-found' | 'forbidden' | 'unauthorized' | 'server' | 'offline' | 'generic';

export interface ErrorPreset {
	// phosphor-svelte doesn't export its icon prop type, and no props are passed to `icon` below
	// (it's rendered bare as `<Icon />`), so the prop shape here is intentionally untyped.
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	icon: Component<any>;
	title: string;
	description: string;
}

export const presets: Record<ErrorKind, ErrorPreset> = {
	'not-found': {
		icon: GhostIcon,
		title: 'Страница не найдена',
		description: 'Такой страницы не существует — возможно, она была перемещена или удалена.'
	},
	forbidden: {
		icon: ProhibitIcon,
		title: 'Доступ запрещён',
		description: 'У вас недостаточно прав для просмотра этой страницы.'
	},
	unauthorized: {
		icon: LockIcon,
		title: 'Требуется вход',
		description: 'Войдите в аккаунт, чтобы получить доступ к этой странице.'
	},
	server: {
		icon: WarningOctagonIcon,
		title: 'Что-то пошло не так',
		description:
			'На сервере произошла ошибка. Мы уже знаем о проблеме — попробуйте обновить страницу.'
	},
	offline: {
		icon: WifiSlashIcon,
		title: 'Нет соединения',
		description: 'Проверьте подключение к интернету и попробуйте снова.'
	},
	generic: {
		icon: CompassIcon,
		title: 'Непредвиденная ошибка',
		description: 'Что-то пошло не так. Попробуйте вернуться на главную или повторить попытку.'
	}
};

/** Maps an HTTP status code to the closest ErrorKind preset. */
export function errorKindFromStatus(status: number): ErrorKind {
	if (status === 404) return 'not-found';
	if (status === 401) return 'unauthorized';
	if (status === 403) return 'forbidden';
	if (status >= 500) return 'server';
	return 'generic';
}
