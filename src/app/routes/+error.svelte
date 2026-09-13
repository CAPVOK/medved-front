<script lang="ts">
	import { page } from '$app/state';
	import { ErrorDisplay, errorKindFromStatus } from '@/shared/ui/error-display';

	const kind = $derived(errorKindFromStatus(page.status));

	const message = $derived(kind === 'generic' ? page.error?.message : undefined);
</script>

<ErrorDisplay status={page.status} {kind} {message} onRetry={() => location.reload()} />
