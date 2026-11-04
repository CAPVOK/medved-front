import { identityControllerLogin } from '@/shared/api/generated';
import { request, toProblem } from '@/shared/api/problem';
import { CHANGE_PASSWORD_PATH, returnPathFrom } from '@/shared/auth';
import { notifyProblem } from '@/shared/lib/notify';

const FAILED = 'Не удалось войти';

export class LoginForm {
	email = $state('');
	password = $state('');
	pending = $state(false);

	submit = async (current: URL): Promise<void> => {
		if (this.pending) return;
		this.pending = true;
		try {
			const identity = await request(FAILED, async () =>
				identityControllerLogin({ body: { email: this.email, password: this.password } })
			);
			window.location.replace(
				identity.mustChangePassword ? CHANGE_PASSWORD_PATH : returnPathFrom(current)
			);
		} catch (error) {
			notifyProblem(toProblem(error, FAILED));
		} finally {
			this.password = '';
			this.pending = false;
		}
	};
}
