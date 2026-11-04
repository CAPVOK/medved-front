<script lang="ts">
	import { untrack } from 'svelte';
	import type { PatientResponseDto } from '@/shared/api/generated';
	import { PageHeader } from '@/shared/ui/page-header';
	import { PatientForm } from '../model/patient-form.svelte';
	import PatientFormCard from './patient-form-card.svelte';

	/** `patient` отсутствует для создания и задан для изменения. */
	let { patient }: { patient?: PatientResponseDto } = $props();

	const form = new PatientForm(untrack(() => patient));
</script>

<PageHeader title={patient ? 'Изменить пациента' : 'Новый пациент'} />

<PatientFormCard
	bind:values={form.values}
	errors={form.errors}
	pending={form.pending}
	onSubmit={form.submit}
/>
