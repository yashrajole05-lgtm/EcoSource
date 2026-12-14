import type { User, UserRole } from '@/types';
import { signInStore, startRegistration, verifyOtp, completeRegistration } from '@/data/store';

export interface SignInPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: User['role'];
  organizationName: string;
  phone?: string;
  countryCode?: string;
  businessType?: string;
  address?: string;
  roles?: UserRole[];
}

export async function signIn(payload: SignInPayload): Promise<{ user: User; token: string }> {
  return signInStore(payload.email, payload.password);
}

export async function register(payload: RegisterPayload): Promise<{ user: User; token: string }> {
  if (payload.role === 'admin' || payload.roles?.includes('admin')) {
    throw new Error('Admin accounts cannot be registered publicly');
  }
  const session = startRegistration({
    name: payload.name,
    email: payload.email,
    password: payload.password,
    phone: payload.phone ?? '9000000000',
    countryCode: payload.countryCode ?? '+91',
    organizationName: payload.organizationName,
    businessType: payload.businessType ?? 'Private Limited',
    address: payload.address ?? 'India',
    roles: payload.roles ?? [payload.role],
  });
  verifyOtp(session.id, 'email', session.emailOtp, true);
  verifyOtp(session.id, 'mobile', session.mobileOtp, true);
  return completeRegistration(session.id);
}

export async function signOut(): Promise<void> {
  /* session cleared by AuthContext */
}
