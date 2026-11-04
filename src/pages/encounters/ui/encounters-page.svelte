<script lang="ts">
	import { ClipboardTextIcon } from 'phosphor-svelte';
	import * as Empty from '@/shared/ui/empty';
	import { PageHeader } from '@/shared/ui/page-header';
</script>

<svelte:head><title>Приёмы — Medved</title></svelte:head>

<PageHeader title="Приёмы" />

<Empty.Root>
	<Empty.Header>
		<Empty.Media variant="icon">
			<ClipboardTextIcon />
		</Empty.Media>
		<Empty.Title>Здесь будет журнал приёмов</Empty.Title>
		<Empty.Description>Раздел в разработке.</Empty.Description>
	</Empty.Header>
</Empty.Root>
