<script lang="ts">
	import { resolve } from '$app/paths';
	import { KeyIcon, SignOutIcon } from 'phosphor-svelte';
	import * as DropdownMenu from '@/shared/ui/dropdown-menu';
	import { ThemeToggle } from '@/shared/ui/theme-toggle';

	interface Props {
		email: string;
		pathname: string;
		logoutPending: boolean;
		onLogout: () => void;
	}

	let { email, pathname, logoutPending, onLogout }: Props = $props();

	const isActive = (section: string) => pathname === section || pathname.startsWith(`${section}/`);
	const initial = $derived(email.charAt(0).toUpperCase());
</script>

<header class="header">
	<a class="brand" href={resolve('/patients')}>
		<span class="mark" aria-hidden="true">M</span>
		<span>Medved</span>
	</a>

	<nav class="sections" aria-label="Разделы">
		<a
			class="section"
			href={resolve('/patients')}
			aria-current={isActive('/patients') ? 'page' : undefined}>Пациенты</a
		>
		<a
			class="section"
			href={resolve('/encounters')}
			aria-current={isActive('/encounters') ? 'page' : undefined}>Приёмы</a
		>
	</nav>

	<div class="end">
		<ThemeToggle />
		<DropdownMenu.Root>
			<DropdownMenu.Trigger class="avatar" aria-label="Учётная запись">
				{initial}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end" class="account-menu">
				<div class="who">
					<span class="avatar avatar-lg" aria-hidden="true">{initial}</span>
					<span class="email">{email}</span>
				</div>
				<DropdownMenu.Separator />
				<DropdownMenu.Item>
					{#snippet child({ props })}
						<a href={resolve('/change-password')} {...props}>
							<KeyIcon />
							Сменить пароль
						</a>
					{/snippet}
				</DropdownMenu.Item>
				<DropdownMenu.Separator />
				<DropdownMenu.Item disabled={logoutPending} onSelect={onLogout}>
					<SignOutIcon />
					Выйти
				</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</div>
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1.5rem;
		min-height: 3.5rem;
		padding: 0.625rem 1rem;
		border-bottom: 1px solid var(--border);
		background: color-mix(in oklch, var(--canvas) 80%, transparent);
		backdrop-filter: saturate(1.8) blur(20px);
	}

	.brand {
		display: flex;
		flex-shrink: 0;
		align-items: center;
		gap: 0.625rem;
		border-radius: var(--radius);
		font-size: 0.9375rem;
		font-weight: 650;
		letter-spacing: -0.01em;
	}

	/* Знак — единственное место, где шкала графиков работает как фирменный цвет. */
	.mark {
		display: grid;
		place-items: center;
		width: 1.75rem;
		height: 1.75rem;
		border-radius: 0.5rem;
		background: linear-gradient(145deg, var(--chart-2), var(--chart-5));
		box-shadow: inset 0 1px 0 color-mix(in oklch, var(--primary-foreground) 25%, transparent);
		color: var(--primary-foreground);
		font-size: 0.8125rem;
		font-weight: 700;
	}

	:global(.dark) .mark {
		color: var(--foreground);
	}

	.sections {
		display: flex;
		gap: 0.125rem;
		order: 3;
		flex-basis: 100%;
		overflow-x: auto;
	}

	.section {
		display: inline-flex;
		align-items: center;
		height: 2rem;
		padding-inline: 0.875rem;
		border-radius: 9999px;
		color: var(--muted-foreground);
		font-size: 0.875rem;
		font-weight: 500;
		white-space: nowrap;
		transition:
			background-color 0.15s,
			color 0.15s;
	}

	.section:hover {
		color: var(--foreground);
		background: var(--muted);
	}

	.section[aria-current='page'] {
		color: var(--foreground);
		background: var(--muted);
	}

	.end {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		margin-left: auto;
	}

	.header :global(.avatar),
	:global(.account-menu) .avatar {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2rem;
		height: 2rem;
		border-radius: 9999px;
		background: radial-gradient(
			120% 120% at 30% 20%,
			color-mix(in oklch, var(--chart-1) 38%, var(--card)),
			color-mix(in oklch, var(--chart-2) 14%, var(--card))
		);
		box-shadow: inset 0 0 0 1px color-mix(in oklch, var(--chart-2) 22%, transparent);
		color: var(--highlight);
		font-size: 0.8125rem;
		font-weight: 600;
		transition: box-shadow 0.15s;
	}

	.header :global(.avatar[data-state='open']) {
		box-shadow:
			inset 0 0 0 1px color-mix(in oklch, var(--chart-2) 22%, transparent),
			0 0 0 3px var(--canvas),
			0 0 0 5px color-mix(in oklch, var(--chart-2) 45%, transparent);
	}

	.header :global(.avatar:focus-visible),
	.section:focus-visible,
	.brand:focus-visible {
		outline: 2px solid var(--ring);
		outline-offset: 2px;
	}

	:global(.account-menu) {
		min-width: 16rem;
	}

	.who {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.5rem 0.625rem 0.625rem;
	}

	.avatar-lg {
		width: 2.5rem;
		height: 2.5rem;
		font-size: 0.9375rem;
	}

	.email {
		overflow: hidden;
		font-size: 0.875rem;
		font-weight: 500;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	@media (min-width: 640px) {
		.header {
			flex-wrap: nowrap;
			height: 3.5rem;
			padding-block: 0;
			padding-inline: 1.5rem;
		}

		.sections {
			order: 0;
			flex-basis: auto;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.section,
		.header :global(.avatar) {
			transition: none;
		}
	}
</style>
