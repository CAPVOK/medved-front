import { patientsControllerFindOne, type PatientResponseDto } from '@/shared/api/generated';
import { Query } from '@/shared/lib/query.svelte';

export const patientQuery = (patientId: string): Query<PatientResponseDto> =>
	new Query('Не удалось загрузить пациента', async (signal) =>
		patientsControllerFindOne({ path: { patientId }, signal })
	);
