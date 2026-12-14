import type { UserRole } from '@/types';

export function homeForRole(role: UserRole) {
  if (role === 'supplier') return '/app/supplier/dashboard';
  if (role === 'admin') return '/app/admin/dashboard';
  if (role === 'logistics') return '/app/logistics';
  return '/app/dashboard';
}
