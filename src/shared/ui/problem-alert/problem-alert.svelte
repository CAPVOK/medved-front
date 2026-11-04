<script lang="ts">
	import { WarningCircleIcon } from 'phosphor-svelte';
	import type { ApiProblem } from '@/shared/api/problem';
	import * as Alert from '@/shared/ui/alert';
	import { Button } from '@/shared/ui/button';

	interface Props {
		problem: ApiProblem;
		onRetry?: () => void;
	}

	let { problem, onRetry }: Props = $props();
</script>

<Alert.Root variant="destructive">
	<WarningCircleIcon />
	<Alert.Title>{problem.title}</Alert.Title>
	<Alert.Description>{problem.detail}</Alert.Description>
	{#if onRetry}
		<Alert.Action>
			<Button variant="outline" size="sm" onclick={onRetry}>Повторить</Button>
		</Alert.Action>
	{/if}
</Alert.Root>
