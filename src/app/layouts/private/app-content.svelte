<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Crumb } from '@/shared/lib/breadcrumbs.svelte';
	import * as Breadcrumb from '@/shared/ui/breadcrumb';

	let { crumbs, children }: { crumbs: Crumb[]; children: Snippet } = $props();
</script>

<main class="content">
	{#if crumbs.length > 1}
		<Breadcrumb.Root>
			<Breadcrumb.List>
				{#each crumbs as crumb, index (index)}
					{#if index > 0}<Breadcrumb.Separator />{/if}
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
	{/if}
	{@render children()}
</main>

<style>
	.content {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		width: 100%;
		max-width: 76rem;
		margin-inline: auto;
		padding: 1.5rem 1rem 3rem;
	}

	.content :global([data-slot='breadcrumb-page']) {
		overflow: hidden;
		font-weight: 500;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.content :global([data-slot='breadcrumb-item']) {
		min-width: 0;
	}

	@media (min-width: 640px) {
		.content {
			padding: 2rem 2rem 3.5rem;
		}
	}
</style>
