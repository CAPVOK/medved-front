<script lang="ts">
	import { MagnifyingGlassIcon } from 'phosphor-svelte';
	import { Input } from '@/shared/ui/input';
	import { Spinner } from '@/shared/ui/spinner';

	interface Props {
		value: string;
		pending: boolean;
		onSearch: (value: string) => void;
	}

	let { value, pending, onSearch }: Props = $props();
</script>

<div class="search" role="search">
	<span class="icon" aria-hidden="true">
		{#if pending}<Spinner aria-label="Поиск" />{:else}<MagnifyingGlassIcon />{/if}
	</span>
	<Input
		type="search"
		placeholder="Поиск по имени"
		aria-label="Поиск пациента по имени"
		autocomplete="off"
		spellcheck={false}
		{value}
		oninput={(event: Event & { currentTarget: HTMLInputElement }) =>
			onSearch(event.currentTarget.value)}
	/>
</div>

<style>
	.search {
		position: relative;
		width: 100%;
		max-width: 22rem;
	}

	.icon {
		position: absolute;
		top: 50%;
		left: 0.875rem;
		display: grid;
		place-items: center;
		color: var(--muted-foreground);
		transform: translateY(-50%);
		pointer-events: none;
	}

	.search :global(input) {
		padding-left: 2.375rem;
	}
</style>
