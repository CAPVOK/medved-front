<script lang="ts" module>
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

	type ErrorPreset = {
		// phosphor-svelte doesn't export its icon prop type, and no props are passed to `icon` below
		// (it's rendered bare as `<Icon />`), so the prop shape here is intentionally untyped.
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		icon: Component<any>;
		title: string;
		description: string;
	};

	const presets: Record<ErrorKind, ErrorPreset> = {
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
</script>

<script lang="ts">
	import { Button } from '@/shared/ui/button';
	import * as Empty from '@/shared/ui/empty';
	import { cn } from '@/shared/lib/cn.js';

	type Props = {
		/** Which preset (icon/title/description) to show. Ignored if `message` is set. */
		kind?: ErrorKind;
		/** Optional HTTP status code, shown as a large code above the title. */
		status?: number;
		/** Overrides the preset description with a specific error message. */
		message?: string;
		/** When provided, shows a "Try again" button that calls this instead of "Back home". */
		onRetry?: () => void;
		/** Where the "Back home" button links to. */
		homeHref?: string;
	};

	let { kind = 'generic', status, message, onRetry, homeHref = '/' }: Props = $props();

	const preset = $derived(presets[kind]);
	const Icon = $derived(preset.icon);
</script>

<div class="flex min-h-[70vh] items-center justify-center p-4">
	<Empty.Root>
		<Empty.Header>
			<Empty.Media variant="icon">
				<Icon />
			</Empty.Media>
			{#if status}
				<p class={cn('text-sm font-medium tracking-widest text-muted-foreground')}>
					ОШИБКА {status}
				</p>
			{/if}
			<Empty.Title>{preset.title}</Empty.Title>
			<Empty.Description>{message ?? preset.description}</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<div class="flex flex-wrap justify-center gap-2">
				{#if onRetry}
					<Button onclick={onRetry}>Повторить попытку</Button>
					<Button variant="outline" href={homeHref}>На главную</Button>
				{:else}
					<Button href={homeHref}>На главную</Button>
				{/if}
			</div>
		</Empty.Content>
	</Empty.Root>
</div>
