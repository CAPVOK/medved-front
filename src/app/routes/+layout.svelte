<script lang="ts">
	import '../styles/layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import favicon from '../assets/favicon.svg';
	import { ThemeToggle } from '@/shared/ui/theme-toggle';

	let { children } = $props();
</script>

<ModeWatcher />

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<header class="flex justify-end p-4">
	<ThemeToggle />
</header>

{@render children()}
