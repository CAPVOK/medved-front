<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PatientResponseDto } from '@/shared/api/generated';
	import * as Table from '@/shared/ui/table';
	import { SEX_LABELS, formatBirthDate } from '../lib/patient-sex';

	interface Props {
		patients: PatientResponseDto[];
		/** Список пересобирается под новый запрос: старые строки ещё видны, но уже не актуальны. */
		busy: boolean;
	}

	let { patients, busy }: Props = $props();
</script>

<div class="frame" class:busy aria-busy={busy}>
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head data-column="name">Имя</Table.Head>
				<Table.Head data-column="birth-date">Дата рождения</Table.Head>
				<Table.Head data-column="sex">Пол</Table.Head>
				<Table.Head data-column="phone">Телефон</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each patients as patient (patient.id)}
				<Table.Row>
					<Table.Cell data-column="name">
						<a class="name" href={resolve(`/patients/${patient.id}`)}>{patient.fullName}</a>
					</Table.Cell>
					<Table.Cell data-column="birth-date">{formatBirthDate(patient.birthDate)}</Table.Cell>
					<Table.Cell data-column="sex">{SEX_LABELS[patient.sex]}</Table.Cell>
					<Table.Cell data-column="phone">{patient.phone ?? '—'}</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>
</div>

<style>
	.frame {
		border: 1px solid var(--border);
		border-radius: calc(var(--radius) * 2.2);
		transition: opacity 0.15s;
	}

	.busy {
		opacity: 0.55;
	}

	.name {
		font-weight: 500;
		text-underline-offset: 4px;
	}

	.name:hover {
		text-decoration: underline;
	}

	/* Вся строка кликабельна: ссылка на имени растягивает зону нажатия на строку. */
	.frame :global(tr:has(.name)) {
		position: relative;
	}

	.name::after {
		position: absolute;
		inset: 0;
		content: '';
	}

	.frame :global([data-column='name']) {
		padding-left: 1.25rem;
	}

	.frame :global([data-column='birth-date']),
	.frame :global([data-column='phone']) {
		font-variant-numeric: tabular-nums;
	}

	.frame :global(td[data-column='sex']),
	.frame :global(td[data-column='phone']) {
		color: var(--muted-foreground);
	}

	.frame :global([data-column='sex']),
	.frame :global([data-column='phone']) {
		display: none;
	}

	@media (min-width: 640px) {
		.frame :global([data-column='sex']) {
			display: table-cell;
		}
	}

	@media (min-width: 768px) {
		.frame :global([data-column='phone']) {
			display: table-cell;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.frame {
			transition: none;
		}
	}
</style>
