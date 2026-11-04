<script lang="ts">
	import { cn, type WithElementRef } from '@/shared/lib/cn.js';
	import type { HTMLAttributes } from 'svelte/elements';
	import { alertVariants, type AlertVariant } from './alert-variants';

	let {
		ref = $bindable(null),
		class: className,
		variant = 'default',
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		variant?: AlertVariant;
	} = $props();
</script>

<div
	bind:this={ref}
	data-slot="alert"
	role="alert"
	class={cn(alertVariants({ variant }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
