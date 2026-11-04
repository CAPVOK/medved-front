<script lang="ts">
	import * as AlertDialog from '@/shared/ui/alert-dialog';
	import { Spinner } from '@/shared/ui/spinner';

	interface Props {
		open: boolean;
		fullName: string;
		pending: boolean;
		onConfirm: () => void;
	}

	let { open = $bindable(), fullName, pending, onConfirm }: Props = $props();
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>Удалить пациента?</AlertDialog.Title>
			<AlertDialog.Description>
				{fullName} пропадёт из списка и поиска. Вернуть пациента в интерфейсе пока нельзя.
			</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Cancel disabled={pending}>Отмена</AlertDialog.Cancel>
			<AlertDialog.Action variant="destructive" disabled={pending} onclick={onConfirm}>
				{#if pending}<Spinner data-icon="inline-start" aria-label="Удаление" />{/if}
				Удалить
			</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
