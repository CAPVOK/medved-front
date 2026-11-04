<script lang="ts">
	import '../styles/layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import favicon from '../assets/favicon.svg';
	import type { Snippet } from 'svelte';
	import { Toaster } from '@/shared/ui/sonner';

	let { children }: { children: Snippet } = $props();
</script>

<ModeWatcher />
<Toaster position="top-right" closeButton />

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

{@render children()}
