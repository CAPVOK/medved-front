import { resolve } from '$app/paths';
import type { Crumb } from '@/shared/lib/breadcrumbs.svelte';

export const patientsCrumb = (): Crumb => ({ label: 'Пациенты', href: resolve('/patients') });
