<script lang="ts">
	import { PatientEditPage } from '@/pages/patients';
	import type { PageProps } from './$types';

	let { params }: PageProps = $props();
</script>

<!-- `{#key}` пересоздаёт форму при переходе на другого пациента: см. страницу пациента. -->
{#key params.patientId}
	<PatientEditPage patientId={params.patientId} />
{/key}
