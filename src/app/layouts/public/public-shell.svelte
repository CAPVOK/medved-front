<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ThemeToggle } from '@/shared/ui/theme-toggle';

	let { children }: { children: Snippet } = $props();
</script>

<div class="screen">
	<header class="topbar">
		<span class="wordmark">Medved</span>
		<ThemeToggle />
	</header>
	<main class="content">
		{@render children()}
	</main>
</div>

<style>
	.screen {
		display: flex;
		flex-direction: column;
		min-height: 100svh;
	}

	.topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 3.5rem;
		padding-inline: 1rem;
	}

	.wordmark {
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.content {
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: center;
		width: 100%;
		max-width: 24rem;
		margin-inline: auto;
		padding: 1.5rem 1rem 5rem;
	}

	@media (min-width: 640px) {
		.topbar {
			padding-inline: 1.5rem;
		}
	}
</style>
