<script lang="ts">
	import { PrivateLayout } from '@/app/layouts';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
</script>

<PrivateLayout user={data.user}>
	{@render children()}
</PrivateLayout>
