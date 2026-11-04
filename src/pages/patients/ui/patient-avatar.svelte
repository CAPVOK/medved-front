<script lang="ts">
	import { initialsOf } from '../lib/patient-age';

	interface Props {
		fullName: string;
		size?: 'md' | 'lg';
	}

	let { fullName, size = 'md' }: Props = $props();
</script>

<span class="avatar" data-size={size} aria-hidden="true">{initialsOf(fullName)}</span>

<style>
	.avatar {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 9999px;
		background: var(--muted);
		color: var(--muted-foreground);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.02em;
	}

	.avatar[data-size='lg'] {
		width: 4rem;
		height: 4rem;
		font-size: 1.25rem;
	}
</style>
