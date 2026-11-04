<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { LoginForm } from '../model/login-form.svelte';
	import LoginCard from './login-card.svelte';

	const form = new LoginForm();

	let ready = $state(false);
	onMount(() => {
		ready = true;
	});
</script>

<svelte:head><title>Вход — Medved</title></svelte:head>

<LoginCard
	bind:email={form.email}
	bind:password={form.password}
	pending={form.pending}
	{ready}
	passwordChanged={page.url.searchParams.has('password-changed')}
	onSubmit={() => void form.submit(page.url)}
/>
