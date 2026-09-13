<script lang="ts">
	import { Button } from '@/shared/ui/button';
</script>

<div class="mx-auto flex max-w-2xl flex-col gap-4 p-8">
	<h1 class="text-2xl font-semibold">О проекте</h1>
	<p class="text-muted-foreground">
		Это пример второй страницы, добавленной по методологии Feature-Sliced Design. Роутинг SvelteKit
		лежит в <code class="text-sm">app/routes</code>, а сама страница — в
		<code class="text-sm">pages/about</code>.
	</p>
	<div>
		<Button href="/" variant="outline">На главную</Button>
	</div>
</div>
