<script lang="ts">
	import { PatientEditPage } from '@/pages/patients';
	import type { PageProps } from './$types';

	let { params }: PageProps = $props();
</script>

<!--
	`{#key}` пересоздаёт страницу при переходе на другого пациента: SvelteKit
	переиспользует компонент на том же маршруте, и без этого остались бы данные
	и поля предыдущего пациента.
-->
{#key params.patientId}
	<PatientEditPage patientId={params.patientId} />
{/key}
