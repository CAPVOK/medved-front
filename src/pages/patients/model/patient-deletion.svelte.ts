import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import { patientsControllerDelete } from '@/shared/api/generated';
import { request, toProblem } from '@/shared/api/problem';
import { notifyProblem, notifySuccess } from '@/shared/lib/notify';

const FAILED = 'Не удалось удалить пациента';

/** Подтверждение и удаление пациента. Удаление мягкое: запись остаётся на сервере. */
export class PatientDeletion {
	open = $state(false);
	pending = $state(false);

	readonly #patientId: string;

	constructor(patientId: string) {
		this.#patientId = patientId;
	}

	ask = (): void => {
		this.open = true;
	};

	confirm = async (): Promise<void> => {
		if (this.pending) return;
		this.pending = true;
		const patientId = this.#patientId;

		try {
			await request(FAILED, async () => patientsControllerDelete({ path: { patientId } }));
			this.open = false;
			notifySuccess('Пациент удалён');
			await goto(resolve('/patients'));
		} catch (error) {
			notifyProblem(toProblem(error, FAILED));
		} finally {
			this.pending = false;
		}
	};
}
