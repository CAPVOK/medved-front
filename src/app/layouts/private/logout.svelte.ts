import { identityControllerLogout } from '@/shared/api/generated';
import { request, toProblem } from '@/shared/api/problem';
import { LOGIN_PATH } from '@/shared/auth';
import { notifyProblem } from '@/shared/lib/notify';

const FAILED = 'Не удалось выйти';

export class Logout {
	pending = $state(false);

	run = async (): Promise<void> => {
		if (this.pending) return;
		this.pending = true;
		try {
			await request(FAILED, async () => identityControllerLogout());
			// Полная перезагрузка, а не goto: сессии больше нет, и в памяти
			// клиента не должно остаться данных предыдущего пользователя.
			window.location.replace(LOGIN_PATH);
		} catch (error) {
			notifyProblem(toProblem(error, FAILED));
		} finally {
			this.pending = false;
		}
	};
}
