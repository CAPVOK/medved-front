import { env } from '$env/dynamic/public';
import { configureApiClient } from '@/shared/api/client';

if (!env.PUBLIC_API_BASE_URL) {
	throw new Error('PUBLIC_API_BASE_URL is not set — see .env.example.');
}

configureApiClient(env.PUBLIC_API_BASE_URL);
