<script lang="ts">
	import { Button } from '@/shared/ui/button';
	import * as Card from '@/shared/ui/card';
	import * as Field from '@/shared/ui/field';
	import { Input } from '@/shared/ui/input';
	import { Spinner } from '@/shared/ui/spinner';

	interface Props {
		/** Подставляется в скрытое поле, чтобы менеджер паролей знал, чей это пароль. */
		email: string;
		mustChangePassword: boolean;
		currentPassword: string;
		newPassword: string;
		confirmation: string;
		/** Нарушения по полям: `{ newPassword: 'текст' }`. */
		errors: Record<string, string>;
		pending: boolean;
		/** Ложь до гидратации: без JS форма ушла бы на сервер обычным POST. */
		ready: boolean;
		onSubmit: () => void;
	}

	let {
		email,
		mustChangePassword,
		currentPassword = $bindable(),
		newPassword = $bindable(),
		confirmation = $bindable(),
		errors,
		pending,
		ready,
		onSubmit
	}: Props = $props();

	const invalid = (field: string) => (errors[field] ? true : undefined);
</script>

<div class="frame">
	<Card.Root>
		<Card.Header>
			<Card.Title>Смена пароля</Card.Title>
			<Card.Description>
				{mustChangePassword
					? 'Перед началом работы замените начальный пароль.'
					: 'После смены пароля нужно будет войти заново на всех устройствах.'}
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<form
				method="POST"
				onsubmit={(event) => {
					event.preventDefault();
					onSubmit();
				}}
			>
				<input type="text" name="username" value={email} autocomplete="username" hidden readonly />
				<Field.Group>
					<Field.Field data-invalid={invalid('currentPassword')}>
						<Field.Label for="current-password">Текущий пароль</Field.Label>
						<Input
							id="current-password"
							type="password"
							autocomplete="current-password"
							maxlength={128}
							required
							aria-invalid={invalid('currentPassword')}
							bind:value={currentPassword}
						/>
						{#if errors.currentPassword}<Field.Error>{errors.currentPassword}</Field.Error>{/if}
					</Field.Field>
					<Field.Field data-invalid={invalid('newPassword')}>
						<Field.Label for="new-password">Новый пароль</Field.Label>
						<Input
							id="new-password"
							type="password"
							autocomplete="new-password"
							minlength={15}
							maxlength={128}
							required
							aria-describedby="new-password-hint"
							aria-invalid={invalid('newPassword')}
							bind:value={newPassword}
						/>
						<Field.Description id="new-password-hint">
							От 15 до 128 символов. Подойдёт длинная фраза из нескольких слов.
						</Field.Description>
						{#if errors.newPassword}<Field.Error>{errors.newPassword}</Field.Error>{/if}
					</Field.Field>
					<Field.Field data-invalid={invalid('confirmation')}>
						<Field.Label for="password-confirmation">Повторите новый пароль</Field.Label>
						<Input
							id="password-confirmation"
							type="password"
							autocomplete="new-password"
							minlength={15}
							maxlength={128}
							required
							aria-invalid={invalid('confirmation')}
							bind:value={confirmation}
						/>
						{#if errors.confirmation}<Field.Error>{errors.confirmation}</Field.Error>{/if}
					</Field.Field>
					<Button type="submit" disabled={pending || !ready}>
						{#if pending}<Spinner data-icon="inline-start" aria-label="Сохранение" />{/if}
						Сменить пароль
					</Button>
				</Field.Group>
			</form>
			<noscript><p class="hint">Для смены пароля включите JavaScript.</p></noscript>
		</Card.Content>
	</Card.Root>
</div>

<style>
	.frame {
		width: 100%;
		max-width: 28rem;
	}

	.frame :global([data-slot='card-title']) {
		font-size: 1.25rem;
	}

	.hint {
		margin-top: 1rem;
		color: var(--muted-foreground);
		font-size: 0.875rem;
	}
</style>
