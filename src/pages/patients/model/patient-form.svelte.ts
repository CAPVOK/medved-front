import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import {
	patientsControllerCreate,
	patientsControllerUpdate,
	type PatientResponseDto
} from '@/shared/api/generated';
import { request, toProblem } from '@/shared/api/problem';
import { notifyProblem, notifySuccess } from '@/shared/lib/notify';

export interface PatientFormValues {
	fullName: string;
	birthDate: string;
	sex: PatientResponseDto['sex'];
	phone: string;
	email: string;
	note: string;
}

const FAILED = 'Не удалось сохранить пациента';

/**
 * Поля снимаются с пациента один раз при создании формы. За пересоздание при
 * переходе между пациентами отвечает `{#key}` на маршруте, а не реактивность.
 */
export class PatientForm {
	values: PatientFormValues;
	pending = $state(false);
	errors = $state<Record<string, string>>({});

	readonly #patientId: string | undefined;

	constructor(patient?: PatientResponseDto) {
		this.#patientId = patient?.id;
		this.values = $state({
			fullName: patient?.fullName ?? '',
			birthDate: patient?.birthDate ?? '',
			sex: patient?.sex ?? 'unknown',
			phone: patient?.phone ?? '',
			email: patient?.email ?? '',
			note: patient?.note ?? ''
		});
	}

	submit = async (): Promise<void> => {
		if (this.pending) return;
		this.pending = true;
		this.errors = {};

		// Пустая строка не пройдёт валидацию: очистка поля — это `null`.
		const body = {
			fullName: this.values.fullName,
			birthDate: this.values.birthDate,
			sex: this.values.sex,
			phone: this.values.phone.trim() || null,
			email: this.values.email.trim() || null,
			note: this.values.note.trim() || null
		};
		const patientId = this.#patientId;

		try {
			await request(FAILED, async () =>
				patientId
					? patientsControllerUpdate({ path: { patientId }, body })
					: patientsControllerCreate({ body })
			);
			notifySuccess(patientId ? 'Изменения сохранены' : 'Пациент добавлен');
			await goto(patientId ? resolve(`/patients/${patientId}`) : resolve('/patients'));
		} catch (error) {
			const problem = toProblem(error, FAILED);
			this.errors = problem.fieldErrors;
			notifyProblem(problem);
		} finally {
			this.pending = false;
		}
	};
}
