<script lang="ts">
	import { CheckCircleIcon } from 'phosphor-svelte';
	import * as Alert from '@/shared/ui/alert';
	import { Button } from '@/shared/ui/button';
	import * as Card from '@/shared/ui/card';
	import * as Field from '@/shared/ui/field';
	import { Input } from '@/shared/ui/input';
	import { Spinner } from '@/shared/ui/spinner';

	interface Props {
		email: string;
		password: string;
		pending: boolean;
		/** Ложь до гидратации: без JS форма ушла бы на сервер обычным POST. */
		ready: boolean;
		passwordChanged: boolean;
		onSubmit: () => void;
	}

	let {
		email = $bindable(),
		password = $bindable(),
		pending,
		ready,
		passwordChanged,
		onSubmit
	}: Props = $props();
</script>

<div class="frame">
	<Card.Root>
		<Card.Header>
			<Card.Title>Вход</Card.Title>
			<Card.Description>Email и пароль выдаёт оператор.</Card.Description>
		</Card.Header>
		<Card.Content>
			<div class="stack">
				{#if passwordChanged}
					<Alert.Root role="status">
						<CheckCircleIcon />
						<Alert.Title>Пароль изменён</Alert.Title>
						<Alert.Description>Войдите с новым паролем.</Alert.Description>
					</Alert.Root>
				{/if}
				<form
					method="POST"
					onsubmit={(event) => {
						event.preventDefault();
						onSubmit();
					}}
				>
					<Field.Group>
						<Field.Field>
							<Field.Label for="login-email">Email</Field.Label>
							<Input
								id="login-email"
								type="email"
								name="email"
								autocomplete="username"
								maxlength={254}
								required
								bind:value={email}
							/>
						</Field.Field>
						<Field.Field>
							<Field.Label for="login-password">Пароль</Field.Label>
							<Input
								id="login-password"
								type="password"
								name="password"
								autocomplete="current-password"
								maxlength={128}
								required
								bind:value={password}
							/>
						</Field.Field>
						<Button type="submit" disabled={pending || !ready}>
							{#if pending}<Spinner data-icon="inline-start" aria-label="Вход" />{/if}
							Войти
						</Button>
					</Field.Group>
				</form>
				<noscript><p class="hint">Для входа включите JavaScript.</p></noscript>
			</div>
		</Card.Content>
		<Card.Footer>
			<p class="hint">Нет доступа или забыли пароль — напишите оператору.</p>
		</Card.Footer>
	</Card.Root>
</div>

<style>
	.frame :global([data-slot='card-title']) {
		font-size: 1.25rem;
	}

	.stack {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.hint {
		color: var(--muted-foreground);
		font-size: 0.875rem;
	}
</style>
