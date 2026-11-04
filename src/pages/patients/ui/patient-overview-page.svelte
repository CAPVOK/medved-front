<script lang="ts">
	import { untrack } from 'svelte';
	import { useBreadcrumbs } from '@/shared/lib/breadcrumbs.svelte';
	import { loadOnMount } from '@/shared/lib/load-on-mount';
	import { LoadingState } from '@/shared/ui/loading-state';
	import { ProblemAlert } from '@/shared/ui/problem-alert';
	import { patientsCrumb } from '../lib/breadcrumbs';
	import { patientQuery } from '../model/patient.svelte';
	import { PatientDeletion } from '../model/patient-deletion.svelte';
	import PatientCover from './patient-cover.svelte';
	import PatientDeleteDialog from './patient-delete-dialog.svelte';
	import PatientSections from './patient-sections.svelte';

	let { patientId }: { patientId: string } = $props();

	const patient = patientQuery(untrack(() => patientId));
	loadOnMount(patient);

	const deletion = new PatientDeletion(untrack(() => patientId));

	useBreadcrumbs(() =>
		patient.data ? [patientsCrumb(), { label: patient.data.fullName }] : [patientsCrumb()]
	);
</script>

<svelte:head><title>Пациент — Medved</title></svelte:head>

{#if patient.data}
	<PatientCover patient={patient.data} onDelete={deletion.ask} />
	<PatientSections />
	<PatientDeleteDialog
		bind:open={deletion.open}
		fullName={patient.data.fullName}
		pending={deletion.pending}
		onConfirm={deletion.confirm}
	/>
{:else if patient.problem}
	<ProblemAlert problem={patient.problem} onRetry={patient.load} />
{:else}
	<LoadingState label="Загружаем пациента" />
{/if}
