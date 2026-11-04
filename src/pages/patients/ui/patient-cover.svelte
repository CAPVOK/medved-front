<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		DotsThreeIcon,
		EnvelopeSimpleIcon,
		PencilSimpleIcon,
		PhoneIcon,
		TrashIcon
	} from 'phosphor-svelte';
	import type { PatientResponseDto } from '@/shared/api/generated';
	import { Button } from '@/shared/ui/button';
	import * as DropdownMenu from '@/shared/ui/dropdown-menu';
	import { ageOn, formatAge } from '../lib/patient-age';
	import { SEX_NOUNS, formatBirthDate } from '../lib/patient-sex';

	interface Props {
		patient: PatientResponseDto;
		onDelete: () => void;
	}

	let { patient, onDelete }: Props = $props();

	const age = $derived(formatAge(ageOn(patient.birthDate, new Date())));
</script>

<header class="cover">
	<div class="identity">
		<p class="facts">
			<span>{age}</span>
			<span class="date">{formatBirthDate(patient.birthDate)}</span>
			<span>{SEX_NOUNS[patient.sex]}</span>
		</p>
		<h1>{patient.fullName}</h1>
		{#if patient.phone || patient.email}
			<p class="contacts">
				{#if patient.phone}
					<span class="contact"><PhoneIcon aria-hidden="true" /><span>{patient.phone}</span></span>
				{/if}
				{#if patient.email}
					<span class="contact"
						><EnvelopeSimpleIcon aria-hidden="true" /><span>{patient.email}</span></span
					>
				{/if}
			</p>
		{/if}
		{#if patient.note}
			<p class="note">{patient.note}</p>
		{/if}
	</div>

	<div class="actions">
		<Button href={resolve(`/patients/${patient.id}/edit`)} variant="outline">
			<PencilSimpleIcon data-icon="inline-start" />
			Изменить
		</Button>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Button {...props} variant="outline" size="icon" aria-label="Ещё действия">
						<DotsThreeIcon weight="bold" />
					</Button>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end">
				<DropdownMenu.Item variant="destructive" onSelect={onDelete}>
					<TrashIcon />
					Удалить пациента
				</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</div>
</header>

<style>
	.cover {
		display: grid;
		gap: 1.25rem;
		padding-block: 0.25rem 0.5rem;
	}

	.identity {
		display: grid;
		gap: 0.625rem;
		min-width: 0;
	}

	.facts {
		display: flex;
		flex-wrap: wrap;
		color: var(--highlight);
		font-size: 0.875rem;
		font-weight: 500;
	}

	.facts span + span::before {
		margin-inline: 0.5rem;
		opacity: 0.6;
		content: '·';
	}

	.date {
		font-variant-numeric: tabular-nums;
	}

	h1 {
		font-size: 2.125rem;
		font-weight: 650;
		letter-spacing: -0.035em;
		line-height: 1.04;
		overflow-wrap: anywhere;
		text-wrap: balance;
	}

	.contacts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem 1.5rem;
	}

	.contact {
		display: inline-flex;
		align-items: flex-start;
		gap: 0.5rem;
		min-width: 0;
		overflow-wrap: anywhere;
		font-variant-numeric: tabular-nums;
	}

	.contact :global(svg) {
		flex-shrink: 0;
		width: 1rem;
		height: 1rem;
		margin-top: 0.1875rem;
		color: var(--muted-foreground);
	}

	.note {
		max-width: 46rem;
		color: var(--muted-foreground);
		white-space: pre-line;
		text-wrap: pretty;
	}

	.actions {
		display: flex;
		gap: 0.5rem;
	}

	@media (min-width: 768px) {
		.cover {
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: end;
			gap: 1rem 2rem;
		}

		h1 {
			font-size: 3.25rem;
			line-height: 1.02;
		}
	}
</style>
