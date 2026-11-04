import { identityControllerPassword } from '@/shared/api/generated';
import { request, toProblem } from '@/shared/api/problem';
import { LOGIN_PATH } from '@/shared/auth';
import { notifyProblem } from '@/shared/lib/notify';

const FAILED = 'Не удалось сменить пароль';

export class ChangePasswordForm {
	currentPassword = $state('');
	newPassword = $state('');
	confirmation = $state('');
	pending = $state(false);
	/** Нарушения по полям: от бэкенда и несовпадение повтора пароля. */
	errors = $state<Record<string, string>>({});

	submit = async (): Promise<void> => {
		if (this.pending) return;
		if (this.newPassword !== this.confirmation) {
			this.errors = { confirmation: 'Пароли не совпадают.' };
			return;
		}
		this.pending = true;
		this.errors = {};
		try {
			await request(FAILED, async () =>
				identityControllerPassword({
					body: { currentPassword: this.currentPassword, newPassword: this.newPassword }
				})
			);
			window.location.replace(`${LOGIN_PATH}?password-changed=1`);
		} catch (error) {
			const problem = toProblem(error, FAILED);
			this.errors = problem.fieldErrors;
			notifyProblem(problem);
		} finally {
			this.currentPassword = '';
			this.newPassword = '';
			this.confirmation = '';
			this.pending = false;
		}
	};
}
