<script lang="ts">
	import { useBreadcrumbs } from '@/shared/lib/breadcrumbs.svelte';
	import { patientsCrumb } from '../lib/breadcrumbs';
	import PatientEditor from './patient-editor.svelte';

	useBreadcrumbs(() => [patientsCrumb(), { label: 'Новый пациент' }]);
</script>

<svelte:head><title>Новый пациент — Medved</title></svelte:head>

<PatientEditor />
