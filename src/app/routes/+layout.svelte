<script lang="ts">
	import '../styles/layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import favicon from '../assets/favicon.svg';

	let { children } = $props();
</script>

<ModeWatcher />

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}
