<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import { toggleMode } from 'mode-watcher';
	import { DownloadIcon, MoonIcon, SunIcon } from 'phosphor-svelte';
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<!-- Small -->
<Button size="sm" variant="outline">Small</Button>

<!-- Medium -->
<Button variant="outline">Default</Button>

<!-- Large -->
<Button size="lg" variant="outline">Large</Button>

<Button onclick={toggleMode} variant="outline" size="icon">
	<SunIcon
		class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 !transition-all dark:scale-0 dark:-rotate-90"
	/>
	<MoonIcon
		class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 !transition-all dark:scale-100 dark:rotate-0"
	/>
	<span class="sr-only">Toggle theme</span>
</Button>

<div class="flex flex-col items-center gap-2 text-sm text-muted-foreground">
	<p class="shimmer shimmer-color-blue-500/60">Generating response&hellip;</p>
	<p class="shimmer shimmer-color-[#378ADD]">Generating response&hellip;</p>
</div>

<Button variant="outline">
	<DownloadIcon />
	Download
</Button>

<!-- Card: plain CSS -->
<div class="card">
	<h2>Plain CSS card</h2>
	<p>Те же стили, но классами прямо в разметке.</p>
	<Button class="mt-3" onclick={() => alert('Tailwind button')}>Click me</Button>
</div>

<!-- Card: Tailwind -->
<div class="rounded-lg border border-border bg-card p-4 text-card-foreground shadow-sm">
	<h2 class="text-lg font-semibold">Plain CSS card</h2>
	<p class="text-sm text-muted-foreground">Те же стили, но классами прямо в разметке.</p>
	<Button class="mt-3" onclick={() => alert('Tailwind button')}>Click me</Button>
</div>

<style>
	.card {
		border: 1px solid var(--border);
		background: var(--card);
		color: var(--card-foreground);
		border-radius: 0.5rem;
		padding: 1rem;
	}

	.card h2 {
		font-size: 1.125rem;
		font-weight: 600;
	}

	.card p {
		font-size: 0.875rem;
		color: var(--muted-foreground);
	}

	.card-button {
		margin-top: 0.75rem;
		height: 2.25rem;
		padding: 0 0.75rem;
		border-radius: 4rem;
		border: 1px solid var(--border);
		background: var(--background);
		font-size: 0.875rem;
		font-weight: 500;
		cursor: pointer;
	}

	.card-button:hover {
		background: var(--muted);
	}
</style>
