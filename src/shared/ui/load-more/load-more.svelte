<script lang="ts">
	import type { ApiProblem } from '@/shared/api/problem';
	import { Button } from '@/shared/ui/button';
	import { ProblemAlert } from '@/shared/ui/problem-alert';
	import { Spinner } from '@/shared/ui/spinner';

	interface Props {
		hasMore: boolean;
		pending: boolean;
		problem: ApiProblem | null;
		onLoadMore: () => void;
		onRetry: () => void;
	}

	let { hasMore, pending, problem, onLoadMore, onRetry }: Props = $props();
</script>

{#if problem}
	<ProblemAlert {problem} {onRetry} />
{:else if hasMore}
	<div class="more">
		<Button variant="outline" disabled={pending} onclick={onLoadMore}>
			{#if pending}<Spinner data-icon="inline-start" aria-label="Загрузка" />{/if}
			Показать ещё
		</Button>
	</div>
{/if}

<style>
	.more {
		display: flex;
		justify-content: center;
	}
</style>
