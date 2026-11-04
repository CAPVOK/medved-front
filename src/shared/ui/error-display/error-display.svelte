<script lang="ts">
	import { Button } from '@/shared/ui/button';
	import * as Empty from '@/shared/ui/empty';
	import { presets, type ErrorKind } from './error-kind';

	interface Props {
		/** Which preset (icon/title/description) to show. Ignored if `message` is set. */
		kind?: ErrorKind;
		/** Optional HTTP status code, shown as a large code above the title. */
		status?: number;
		/** Overrides the preset description with a specific error message. */
		message?: string;
		/** When provided, shows a "Try again" button that calls this instead of "Back home". */
		onRetry?: () => void;
		/** Where the "Back home" button links to. */
		homeHref?: string;
	}

	let { kind = 'generic', status, message, onRetry, homeHref = '/' }: Props = $props();

	const preset = $derived(presets[kind]);
	const Icon = $derived(preset.icon);
</script>

<div class="screen">
	<Empty.Root>
		<Empty.Header>
			<Empty.Media variant="icon">
				<Icon />
			</Empty.Media>
			{#if status}
				<p class="code">Ошибка {status}</p>
			{/if}
			<Empty.Title>{preset.title}</Empty.Title>
			<Empty.Description>{message ?? preset.description}</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<div class="actions">
				{#if onRetry}
					<Button onclick={onRetry}>Повторить попытку</Button>
					<Button variant="outline" href={homeHref}>На главную</Button>
				{:else}
					<Button href={homeHref}>На главную</Button>
				{/if}
			</div>
		</Empty.Content>
	</Empty.Root>
</div>

<style>
	.screen {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 70vh;
		padding: 1rem;
	}

	.code {
		color: var(--muted-foreground);
		font-size: 0.875rem;
		font-weight: 500;
		font-variant-numeric: tabular-nums;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem;
	}
</style>
