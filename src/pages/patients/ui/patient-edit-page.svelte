<script lang="ts">
	import { resolve } from '$app/paths';
	import { untrack } from 'svelte';
	import { useBreadcrumbs } from '@/shared/lib/breadcrumbs.svelte';
	import { loadOnMount } from '@/shared/lib/load-on-mount';
	import { LoadingState } from '@/shared/ui/loading-state';
	import { ProblemAlert } from '@/shared/ui/problem-alert';
	import { patientsCrumb } from '../lib/breadcrumbs';
	import { patientQuery } from '../model/patient.svelte';
	import PatientEditor from './patient-editor.svelte';

	let { patientId }: { patientId: string } = $props();

	const patient = patientQuery(untrack(() => patientId));
	loadOnMount(patient);

	useBreadcrumbs(() =>
		patient.data
			? [
					patientsCrumb(),
					{ label: patient.data.fullName, href: resolve(`/patients/${patient.data.id}`) },
					{ label: 'Изменение' }
				]
			: [patientsCrumb()]
	);
</script>

<svelte:head><title>Пациент — Medved</title></svelte:head>

{#if patient.data}
	<PatientEditor patient={patient.data} />
{:else if patient.problem}
	<ProblemAlert problem={patient.problem} onRetry={patient.load} />
{:else}
	<LoadingState label="Загружаем пациента" />
{/if}
