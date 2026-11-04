<script lang="ts">
	import type { Snippet } from 'svelte';
	import { PublicShell } from '@/app/layouts';

	let { children }: { children: Snippet } = $props();
</script>

<PublicShell>
	{@render children()}
</PublicShell>
