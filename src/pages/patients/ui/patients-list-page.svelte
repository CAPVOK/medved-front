<script lang="ts">
	import { resolve } from '$app/paths';
	import { MagnifyingGlassIcon, PlusIcon, UsersIcon } from 'phosphor-svelte';
	import { loadOnMount } from '@/shared/lib/load-on-mount';
	import { Button } from '@/shared/ui/button';
	import * as Empty from '@/shared/ui/empty';
	import { LoadMore } from '@/shared/ui/load-more';
	import { LoadingState } from '@/shared/ui/loading-state';
	import { PageHeader } from '@/shared/ui/page-header';
	import { ProblemAlert } from '@/shared/ui/problem-alert';
	import { PatientsList } from '../model/patients-list.svelte';
	import PatientsSearch from './patients-search.svelte';
	import PatientsTable from './patients-table.svelte';

	const patients = new PatientsList();
	const list = patients.list;
	loadOnMount(list);

	const noPatientsYet = $derived(
		list.loaded &&
			list.items.length === 0 &&
			list.filter === '' &&
			patients.query === '' &&
			!list.problem
	);
	const nothingFound = $derived(
		list.items.length === 0 && list.filter !== '' && list.loading === 'idle' && !list.problem
	);
</script>

<svelte:head><title>Пациенты — Medved</title></svelte:head>

{#snippet addPatient()}
	<Button href={resolve('/patients/new')}>
		<PlusIcon data-icon="inline-start" />
		Добавить пациента
	</Button>
{/snippet}

{#if !list.loaded}
	<PageHeader title="Пациенты" actions={addPatient} />
	{#if list.problem}
		<ProblemAlert problem={list.problem} onRetry={list.retry} />
	{:else}
		<LoadingState label="Загружаем пациентов" />
	{/if}
{:else if noPatientsYet}
	<PageHeader title="Пациенты" />
	<Empty.Root>
		<Empty.Header>
			<Empty.Media variant="icon">
				<UsersIcon />
			</Empty.Media>
			<Empty.Title>Пациентов пока нет</Empty.Title>
			<Empty.Description>Добавьте первого пациента, чтобы начать вести записи.</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			{@render addPatient()}
		</Empty.Content>
	</Empty.Root>
{:else}
	<PageHeader title="Пациенты" actions={addPatient} />
	<PatientsSearch
		value={patients.query}
		pending={list.loading === 'reset'}
		onSearch={patients.search}
	/>
	{#if nothingFound}
		<Empty.Root>
			<Empty.Header>
				<Empty.Media variant="icon">
					<MagnifyingGlassIcon />
				</Empty.Media>
				<Empty.Title>Никого не нашли</Empty.Title>
				<Empty.Description>Проверьте написание или введите часть имени.</Empty.Description>
			</Empty.Header>
		</Empty.Root>
	{:else}
		<PatientsTable patients={list.items} busy={list.loading === 'reset'} />
	{/if}
	<LoadMore
		hasMore={list.hasMore}
		pending={list.loading === 'more'}
		problem={list.problem}
		onLoadMore={list.loadMore}
		onRetry={list.retry}
	/>
{/if}
