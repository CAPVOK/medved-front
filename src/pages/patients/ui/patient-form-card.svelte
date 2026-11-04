<script lang="ts">
	import { Button } from '@/shared/ui/button';
	import * as Card from '@/shared/ui/card';
	import * as Field from '@/shared/ui/field';
	import { Input } from '@/shared/ui/input';
	import * as NativeSelect from '@/shared/ui/native-select';
	import { Spinner } from '@/shared/ui/spinner';
	import { Textarea } from '@/shared/ui/textarea';
	import { SEX_OPTIONS } from '../lib/patient-sex';
	import type { PatientFormValues } from '../model/patient-form.svelte';

	interface Props {
		values: PatientFormValues;
		/** Ошибки по полям из ответа API: `{ fullName: 'текст' }`. */
		errors: Record<string, string>;
		pending: boolean;
		/** Куда ведёт «Отмена»: к пациенту при изменении, к списку при создании. */
		cancelHref: string;
		onSubmit: () => void;
	}

	let { values = $bindable(), errors, pending, cancelHref, onSubmit }: Props = $props();

	const invalid = (field: keyof PatientFormValues) => (errors[field] ? true : undefined);
</script>

<form
	class="frame"
	onsubmit={(event) => {
		event.preventDefault();
		onSubmit();
	}}
>
	<Card.Root>
		<Card.Content>
			<Field.Group>
				<Field.Field data-invalid={invalid('fullName')}>
					<Field.Label for="patient-fullName">Полное имя</Field.Label>
					<Input
						id="patient-fullName"
						type="text"
						autocomplete="off"
						maxlength={200}
						required
						aria-invalid={invalid('fullName')}
						bind:value={values.fullName}
					/>
					{#if errors.fullName}<Field.Error>{errors.fullName}</Field.Error>{/if}
				</Field.Field>

				<div class="pair">
					<Field.Field data-invalid={invalid('birthDate')}>
						<Field.Label for="patient-birthDate">Дата рождения</Field.Label>
						<Input
							id="patient-birthDate"
							type="date"
							required
							aria-invalid={invalid('birthDate')}
							bind:value={values.birthDate}
						/>
						{#if errors.birthDate}<Field.Error>{errors.birthDate}</Field.Error>{/if}
					</Field.Field>
					<Field.Field data-invalid={invalid('sex')}>
						<Field.Label for="patient-sex">Пол</Field.Label>
						<NativeSelect.Root
							id="patient-sex"
							aria-invalid={invalid('sex')}
							bind:value={values.sex}
						>
							{#each SEX_OPTIONS as [value, label] (value)}
								<NativeSelect.Option {value}>{label}</NativeSelect.Option>
							{/each}
						</NativeSelect.Root>
						{#if errors.sex}<Field.Error>{errors.sex}</Field.Error>{/if}
					</Field.Field>
				</div>

				<div class="pair">
					<Field.Field data-invalid={invalid('phone')}>
						<Field.Label for="patient-phone">Телефон</Field.Label>
						<Input
							id="patient-phone"
							type="tel"
							autocomplete="off"
							maxlength={32}
							aria-invalid={invalid('phone')}
							bind:value={values.phone}
						/>
						{#if errors.phone}<Field.Error>{errors.phone}</Field.Error>{/if}
					</Field.Field>
					<Field.Field data-invalid={invalid('email')}>
						<Field.Label for="patient-email">Email</Field.Label>
						<Input
							id="patient-email"
							type="email"
							autocomplete="off"
							maxlength={254}
							aria-invalid={invalid('email')}
							bind:value={values.email}
						/>
						{#if errors.email}<Field.Error>{errors.email}</Field.Error>{/if}
					</Field.Field>
				</div>

				<Field.Field data-invalid={invalid('note')}>
					<Field.Label for="patient-note">Заметка</Field.Label>
					<Textarea
						id="patient-note"
						maxlength={2000}
						aria-invalid={invalid('note')}
						bind:value={values.note}
					/>
					{#if errors.note}<Field.Error>{errors.note}</Field.Error>{/if}
				</Field.Field>
			</Field.Group>
		</Card.Content>
		<Card.Footer>
			<div class="actions">
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- href уже прошёл resolve() у вызывающего -->
				<Button href={cancelHref} variant="outline">Отмена</Button>
				<Button type="submit" disabled={pending}>
					{#if pending}<Spinner data-icon="inline-start" aria-label="Сохранение" />{/if}
					Сохранить
				</Button>
			</div>
		</Card.Footer>
	</Card.Root>
</form>

<style>
	.frame {
		width: 100%;
		max-width: 42rem;
	}

	.pair {
		display: grid;
		gap: 1.75rem;
	}

	@media (min-width: 640px) {
		.pair {
			grid-template-columns: 1fr 1fr;
		}
	}

	.actions {
		display: flex;
		justify-content: flex-end;
		gap: 0.5rem;
		width: 100%;
	}

	/* Обёртка NativeSelect по умолчанию сжимается до содержимого. */
	.frame :global([data-slot='native-select-wrapper']) {
		width: 100%;
	}

	.frame :global(textarea) {
		min-height: 7rem;
	}
</style>
