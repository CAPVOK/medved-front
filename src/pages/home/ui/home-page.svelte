<script lang="ts">
	import { Button } from '@/shared/ui/button';
	import * as Empty from '@/shared/ui/empty';
	import { RocketLaunchIcon } from 'phosphor-svelte';
</script>

<div class="flex min-h-[70vh] items-center justify-center p-4">
	<Empty.Root>
		<Empty.Header>
			<Empty.Media variant="icon">
				<RocketLaunchIcon />
			</Empty.Media>
			<Empty.Title>Пока здесь пусто</Empty.Title>
			<Empty.Description>
				Это стартовая страница приложения — контента ещё нет. Начните с первой страницы или фичи, и
				она появится здесь.
			</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<div class="flex flex-wrap justify-center gap-2">
				<Button href="https://svelte.dev/docs/kit" target="_blank">Документация SvelteKit</Button>
				<Button variant="outline" href="https://shadcn-svelte.com/docs/components" target="_blank">
					Компоненты shadcn-svelte
				</Button>
				<Button variant="outline" href="/about">О проекте</Button>
			</div>
		</Empty.Content>
	</Empty.Root>
</div>
