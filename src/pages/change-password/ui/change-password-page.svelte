<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { ChangePasswordForm } from '../model/change-password-form.svelte';
	import ChangePasswordCard from './change-password-card.svelte';

	const form = new ChangePasswordForm();

	let ready = $state(false);
	onMount(() => {
		ready = true;
	});
</script>

<svelte:head><title>Смена пароля — Medved</title></svelte:head>

<ChangePasswordCard
	email={page.data.user?.email ?? ''}
	mustChangePassword={page.data.user?.mustChangePassword ?? false}
	bind:currentPassword={form.currentPassword}
	bind:newPassword={form.newPassword}
	bind:confirmation={form.confirmation}
	pending={form.pending}
	{ready}
	errors={form.errors}
	onSubmit={form.submit}
/>
