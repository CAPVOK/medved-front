<script lang="ts">
	import { resolve } from '$app/paths';
	import { CaretRightIcon } from 'phosphor-svelte';
	import type { PatientResponseDto } from '@/shared/api/generated';
	import * as Card from '@/shared/ui/card';
	import * as Table from '@/shared/ui/table';
	import { ageOn, formatAge } from '../lib/patient-age';
	import { SEX_NOUNS, formatBirthDate } from '../lib/patient-sex';
	import PatientAvatar from './patient-avatar.svelte';

	interface Props {
		patients: PatientResponseDto[];
		/** Список пересобирается под новый запрос: старые строки ещё видны, но уже не актуальны. */
		busy: boolean;
	}

	let { patients, busy }: Props = $props();

	const today = new Date();
</script>

<div class="frame" class:busy aria-busy={busy}>
	<Card.Root>
		<Table.Root>
			<Table.Header>
				<Table.Row>
					<Table.Head data-column="name">Полное имя</Table.Head>
					<Table.Head data-column="birth-date">Дата рождения</Table.Head>
					<Table.Head data-column="sex">Пол</Table.Head>
					<Table.Head data-column="phone">Телефон</Table.Head>
					<Table.Head data-column="go"><span class="hidden-label">Открыть</span></Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each patients as patient (patient.id)}
					<Table.Row>
						<Table.Cell data-column="name">
							<span class="who">
								<PatientAvatar fullName={patient.fullName} />
								<a class="name" href={resolve(`/patients/${patient.id}`)}>{patient.fullName}</a>
							</span>
						</Table.Cell>
						<Table.Cell data-column="birth-date">
							{formatBirthDate(patient.birthDate)}
							<span class="age">{formatAge(ageOn(patient.birthDate, today))}</span>
						</Table.Cell>
						<Table.Cell data-column="sex" data-unknown={patient.sex === 'unknown' || undefined}>
							{SEX_NOUNS[patient.sex]}
						</Table.Cell>
						<Table.Cell data-column="phone" data-empty={!patient.phone || undefined}>
							{patient.phone ?? 'не указан'}
						</Table.Cell>
						<Table.Cell data-column="go"><CaretRightIcon /></Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</Card.Root>
</div>

<style>
	.frame {
		transition: opacity 0.15s;
	}

	.hidden-label {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.busy {
		opacity: 0.55;
	}

	.frame :global([data-slot='card']) {
		padding: 0.375rem 0.5rem 0.5rem;
	}

	.frame :global(th) {
		height: 2.75rem;
		color: var(--muted-foreground);
		font-size: 0.75rem;
		font-weight: 500;
	}

	.frame :global(td) {
		height: 3.75rem;
	}

	.frame :global(th),
	.frame :global(td) {
		padding-inline: 1rem;
	}

	.frame :global(tbody tr) {
		position: relative;
	}

	.frame :global(tbody tr:hover) {
		background: color-mix(in oklch, var(--muted) 70%, transparent);
	}

	.who {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.name {
		font-weight: 550;
		text-underline-offset: 4px;
		white-space: normal;
	}

	.name:hover {
		text-decoration: underline;
	}

	/* Вся строка кликабельна: ссылка на имени растягивает зону нажатия на строку. */
	.name::after {
		position: absolute;
		inset: 0;
		content: '';
	}

	.age {
		margin-left: 0.5rem;
		color: var(--muted-foreground);
	}

	.frame :global([data-column='birth-date']),
	.frame :global([data-column='phone']) {
		font-variant-numeric: tabular-nums;
	}

	.frame :global([data-unknown]),
	.frame :global([data-empty]) {
		color: var(--muted-foreground);
	}

	.frame :global(td[data-column='go']) {
		width: 2.75rem;
		color: var(--muted-foreground);
		text-align: right;
	}

	.frame :global(td[data-column='go'] svg) {
		width: 0.875rem;
		height: 0.875rem;
		opacity: 0;
		transition: opacity 0.15s;
	}

	.frame :global(tbody tr:hover td[data-column='go'] svg) {
		opacity: 1;
	}

	.frame :global([data-column='sex']),
	.frame :global([data-column='phone']),
	.frame :global([data-column='go']) {
		display: none;
	}

	@media (max-width: 639px) {
		.frame :global(th),
		.frame :global(td) {
			padding-inline: 0.625rem;
		}

		.age {
			display: block;
			margin-left: 0;
		}
	}

	@media (min-width: 640px) {
		.frame :global([data-column='sex']),
		.frame :global([data-column='go']) {
			display: table-cell;
		}
	}

	@media (min-width: 768px) {
		.frame :global([data-column='phone']) {
			display: table-cell;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.frame,
		.frame :global(td[data-column='go'] svg) {
			transition: none;
		}
	}
</style>
