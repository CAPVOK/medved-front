import type { IdentityResponseDto } from '@/shared/api/generated';

declare global {
	namespace App {
		interface Locals {
			user: IdentityResponseDto | null;
		}
		interface PageData {
			/** Заполняет layout группы `(private)`; на публичных страницах поля нет. */
			user?: IdentityResponseDto;
		}
	}
}
export {};
