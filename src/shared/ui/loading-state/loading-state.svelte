<script lang="ts">
	import { Spinner } from '@/shared/ui/spinner';

	let { label }: { label: string } = $props();
</script>

<div class="loading" role="status">
	<Spinner aria-hidden="true" />
	<span>{label}</span>
</div>

<style>
	.loading {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		min-height: 12rem;
		color: var(--muted-foreground);
		font-size: 0.875rem;
	}
</style>
