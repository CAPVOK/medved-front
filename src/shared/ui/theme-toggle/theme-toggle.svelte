<script lang="ts">
	import { toggleMode } from 'mode-watcher';
	import { MoonIcon, SunIcon } from 'phosphor-svelte';
	import { Button } from '@/shared/ui/button';
</script>

<Button onclick={toggleMode} variant="ghost" size="icon">
	<span class="icon sun"><SunIcon /></span>
	<span class="icon moon"><MoonIcon /></span>
	<span class="sr-only">Сменить тему</span>
</Button>

<style>
	.icon {
		display: grid;
		place-items: center;
		transition:
			transform 0.2s,
			opacity 0.2s;
	}

	.moon {
		position: absolute;
		opacity: 0;
		transform: rotate(90deg) scale(0);
	}

	:global(.dark) .sun {
		opacity: 0;
		transform: rotate(-90deg) scale(0);
	}

	:global(.dark) .moon {
		opacity: 1;
		transform: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.icon {
			transition: none;
		}
	}
</style>
