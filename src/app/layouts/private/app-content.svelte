<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="content">
	{@render children()}
</div>

<style>
	.content {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		width: 100%;
		max-width: 64rem;
		margin-inline: auto;
		padding: 2rem 1rem;
	}

	@media (min-width: 640px) {
		.content {
			padding: 2.5rem 1.5rem;
		}
	}
</style>
