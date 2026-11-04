<script lang="ts">
	import { CalendarBlankIcon, FilesIcon, PillIcon, StethoscopeIcon } from 'phosphor-svelte';
	import type { Component } from 'svelte';
	import * as Card from '@/shared/ui/card';

	/**
	 * Сводка по пациенту, пока у бэкенда есть только сами пациенты: блоки стоят
	 * на своих местах и получат данные вместе с соответствующими API.
	 */
	const sections: { title: string; icon: Component; text: string }[] = [
		{ title: 'Диагнозы', icon: StethoscopeIcon, text: 'Текущие диагнозы и их статусы.' },
		{ title: 'Назначения', icon: PillIcon, text: 'Действующие препараты и исследования.' },
		{ title: 'Приёмы', icon: CalendarBlankIcon, text: 'Последние приёмы и их заключения.' },
		{ title: 'Документы', icon: FilesIcon, text: 'Анализы, снимки и заключения.' }
	];
</script>

<div class="grid">
	{#each sections as section (section.title)}
		<Card.Root>
			<Card.Header>
				<Card.Title>{section.title}</Card.Title>
			</Card.Header>
			<Card.Content>
				<div class="soon">
					<span class="icon" aria-hidden="true"><section.icon /></span>
					<p>
						{section.text}
						<span class="muted">Раздел в разработке.</span>
					</p>
				</div>
			</Card.Content>
		</Card.Root>
	{/each}
</div>

<style>
	.grid {
		display: grid;
		gap: 1rem;
	}

	.soon {
		display: flex;
		align-items: center;
		gap: 0.875rem;
		min-height: 4rem;
	}

	.icon {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 0.75rem;
		background: var(--muted);
		color: var(--muted-foreground);
	}

	.icon :global(svg) {
		width: 1.25rem;
		height: 1.25rem;
	}

	.muted {
		display: block;
		color: var(--muted-foreground);
	}

	@media (min-width: 768px) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
