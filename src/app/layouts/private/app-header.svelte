<script lang="ts">
	import { resolve } from '$app/paths';
	import { KeyIcon, SignOutIcon } from 'phosphor-svelte';
	import type { Crumb } from '@/shared/lib/breadcrumbs.svelte';
	import * as Breadcrumb from '@/shared/ui/breadcrumb';
	import * as DropdownMenu from '@/shared/ui/dropdown-menu';
	import { ThemeToggle } from '@/shared/ui/theme-toggle';

	interface Props {
		email: string;
		pathname: string;
		crumbs: Crumb[];
		logoutPending: boolean;
		onLogout: () => void;
	}

	let { email, pathname, crumbs, logoutPending, onLogout }: Props = $props();

	const isActive = (section: string) => pathname === section || pathname.startsWith(`${section}/`);
</script>

<header class="header">
	<div class="bar">
		<a class="brand" href={resolve('/patients')}>
			<span class="mark" aria-hidden="true">M</span>
			<span class="wordmark" class:compact={crumbs.length > 0}>Medved</span>
		</a>

		{#if crumbs.length > 0}
			<div class="trail">
				<Breadcrumb.Root>
					<Breadcrumb.List>
						{#each crumbs as crumb, index (index)}
							<Breadcrumb.Separator>/</Breadcrumb.Separator>
							<Breadcrumb.Item>
								{#if crumb.href && index < crumbs.length - 1}
									<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- href уже прошёл resolve() на странице -->
									<Breadcrumb.Link href={crumb.href}>{crumb.label}</Breadcrumb.Link>
								{:else}
									<Breadcrumb.Page>{crumb.label}</Breadcrumb.Page>
								{/if}
							</Breadcrumb.Item>
						{/each}
					</Breadcrumb.List>
				</Breadcrumb.Root>
			</div>
		{/if}

		<div class="end">
			<ThemeToggle />
			<DropdownMenu.Root>
				<DropdownMenu.Trigger class="avatar" aria-label="Учётная запись">
					{email.charAt(0).toUpperCase()}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end">
					<DropdownMenu.Label>{email}</DropdownMenu.Label>
					<DropdownMenu.Separator />
					<DropdownMenu.Group>
						<DropdownMenu.Item>
							{#snippet child({ props })}
								<a href={resolve('/change-password')} {...props}>
									<KeyIcon />
									Сменить пароль
								</a>
							{/snippet}
						</DropdownMenu.Item>
						<DropdownMenu.Item disabled={logoutPending} onSelect={onLogout}>
							<SignOutIcon />
							Выйти
						</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</div>
	</div>

	<nav class="tabs" aria-label="Разделы">
		<a
			href={resolve('/patients')}
			aria-current={isActive('/patients') ? 'page' : undefined}
			class="tab">Пациенты</a
		>
		<a
			href={resolve('/encounters')}
			aria-current={isActive('/encounters') ? 'page' : undefined}
			class="tab">Приёмы</a
		>
	</nav>
</header>

<style>
	/* Верхний ярус уезжает при прокрутке, вкладки остаются у края экрана. */
	.header {
		--bar-height: 3.5rem;

		position: sticky;
		top: calc(var(--bar-height) * -1);
		z-index: 10;
		border-bottom: 1px solid var(--border);
		background: color-mix(in oklch, var(--background) 92%, transparent);
		backdrop-filter: blur(10px);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		height: var(--bar-height);
		padding-inline: 1rem;
	}

	.brand {
		display: flex;
		flex-shrink: 0;
		align-items: center;
		gap: 0.625rem;
		border-radius: var(--radius);
	}

	.mark {
		display: grid;
		place-items: center;
		width: 1.75rem;
		height: 1.75rem;
		border-radius: calc(var(--radius) * 0.8);
		background: var(--foreground);
		color: var(--background);
		font-size: 0.875rem;
		font-weight: 700;
	}

	.wordmark {
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.trail {
		min-width: 0;
		overflow: hidden;
	}

	.trail :global([data-slot='breadcrumb-list']) {
		flex-wrap: nowrap;
	}

	.trail :global([data-slot='breadcrumb-separator']) {
		color: var(--border);
		font-size: 1.125rem;
		font-weight: 300;
	}

	.trail :global([data-slot='breadcrumb-item']) {
		min-width: 0;
		white-space: nowrap;
	}

	.trail :global([data-slot='breadcrumb-page']) {
		overflow: hidden;
		font-weight: 500;
		text-overflow: ellipsis;
	}

	.end {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		margin-left: auto;
	}

	.end :global(.avatar) {
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		margin-left: 0.25rem;
		border-radius: 9999px;
		background: var(--muted);
		color: var(--foreground);
		font-size: 0.8125rem;
		font-weight: 600;
		transition: box-shadow 0.15s;
	}

	.end :global(.avatar:hover),
	.end :global(.avatar[data-state='open']) {
		box-shadow: 0 0 0 2px var(--border);
	}

	.end :global(.avatar:focus-visible) {
		outline: 2px solid var(--ring);
		outline-offset: 2px;
	}

	.tabs {
		display: flex;
		gap: 0.25rem;
		padding-inline: 0.5rem;
		overflow-x: auto;
	}

	.tab {
		position: relative;
		padding: 0.75rem 0.75rem 0.875rem;
		color: var(--muted-foreground);
		font-size: 0.875rem;
		font-weight: 500;
		white-space: nowrap;
		transition: color 0.15s;
	}

	.tab:hover {
		color: var(--foreground);
	}

	.tab[aria-current='page'] {
		color: var(--foreground);
	}

	.tab[aria-current='page']::after {
		position: absolute;
		right: 0.75rem;
		bottom: -1px;
		left: 0.75rem;
		height: 2px;
		border-radius: 2px;
		background: var(--foreground);
		content: '';
	}

	.tab:focus-visible,
	.brand:focus-visible {
		outline: 2px solid var(--ring);
		outline-offset: -2px;
		border-radius: var(--radius);
	}

	@media (max-width: 479px) {
		.wordmark.compact {
			display: none;
		}
	}

	@media (min-width: 640px) {
		.bar {
			padding-inline: 1.5rem;
		}

		.tabs {
			padding-inline: 1rem;
		}
	}
</style>
