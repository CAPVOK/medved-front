<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import type { IdentityResponseDto } from '@/shared/api/generated';
	import { provideBreadcrumbs } from '@/shared/lib/breadcrumbs.svelte';
	import AppContent from './app-content.svelte';
	import AppHeader from './app-header.svelte';
	import { Logout } from './logout.svelte';

	let { user, children }: { user: IdentityResponseDto; children: Snippet } = $props();

	const logout = new Logout();
	const breadcrumbs = provideBreadcrumbs();
</script>

<AppHeader
	email={user.email}
	pathname={page.url.pathname}
	crumbs={breadcrumbs.items}
	logoutPending={logout.pending}
	onLogout={logout.run}
/>
<AppContent>
	{@render children()}
</AppContent>
