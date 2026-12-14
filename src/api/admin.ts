import type { Organization, User, AuditEvent } from '@/types';
import {
  listOrganizations, getSupplier, listUsers, listAudit,
  verifyOrganizationStore, rejectOrganizationStore, suspendOrganizationStore,
} from '@/data/store';

export async function fetchOrganizations(): Promise<Organization[]> {
  return listOrganizations();
}

export async function fetchOrganization(id: string): Promise<Organization | undefined> {
  return getSupplier(id) ?? listOrganizations().find((o) => o.id === id);
}

export async function fetchUsers(): Promise<User[]> {
  return listUsers();
}

export async function verifyOrganization(id: string) {
  verifyOrganizationStore(id, 'Admin User');
  return { ok: true };
}

export async function rejectOrganization(id: string, reason: string) {
  rejectOrganizationStore(id, reason, 'Admin User');
  return { ok: true };
}

export async function suspendOrganization(id: string) {
  suspendOrganizationStore(id, 'Admin User');
  return { ok: true };
}

export async function fetchAuditEvents(): Promise<AuditEvent[]> {
  return listAudit();
}
