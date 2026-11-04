<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		actions?: Snippet;
	}

	let { title, actions }: Props = $props();
</script>

<header class="page-header">
	<h1>{title}</h1>
	{#if actions}
		<div class="actions">{@render actions()}</div>
	{/if}
</header>

<style>
	.page-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
	}

	h1 {
		font-size: 1.875rem;
		font-weight: 650;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	@media (min-width: 640px) {
		h1 {
			font-size: 2.5rem;
		}
	}

	.actions {
		display: flex;
		gap: 0.5rem;
	}
</style>
