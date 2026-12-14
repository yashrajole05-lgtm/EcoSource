import type { MaterialQuery, User } from '@/types';
import {
  getDb,
  listMaterials,
  listSuppliers,
  getSupplier,
  listOrganizations,
  listUsers,
  listRFQs,
  listQuotations,
  getQuotation,
  listPurchaseOrders,
  getPurchaseOrder,
  getNegotiation,
  signInStore,
} from '@/data/store';

export const organizations = new Proxy([] as ReturnType<typeof listOrganizations>, {
  get(_t, prop) {
    const data = listOrganizations();
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});

export const materials = new Proxy([] as ReturnType<typeof listAllMaterialsSafe>, {
  get(_t, prop) {
    const data = getDb().materials;
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});

function listAllMaterialsSafe() {
  return getDb().materials;
}

export const users = new Proxy([] as ReturnType<typeof listUsers>, {
  get(_t, prop) {
    const data = listUsers();
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});

export const rfqs = new Proxy([] as ReturnType<typeof listRFQs>, {
  get(_t, prop) {
    const data = getDb().rfqs;
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});

export const quotations = new Proxy([] as ReturnType<typeof listQuotations>, {
  get(_t, prop) {
    const data = getDb().quotations;
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});

export const purchaseOrders = new Proxy([] as ReturnType<typeof listPurchaseOrders>, {
  get(_t, prop) {
    const data = getDb().purchaseOrders;
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});

export const negotiations = new Proxy([] as ReturnType<typeof getDb>['negotiations'], {
  get(_t, prop) {
    const data = getDb().negotiations;
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});

export function getBuyerActivity() {
  return getDb().buyerActivity;
}
export function getBuyerAttention() {
  return getDb().buyerAttention;
}
export function getSupplierActivity() {
  return getDb().supplierActivity;
}
export function getSupplierAttention() {
  return getDb().supplierAttention;
}

export const buyerActivity = new Proxy([] as ReturnType<typeof getBuyerActivity>, {
  get(_t, prop) {
    const data = getBuyerActivity();
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});
export const buyerAttention = new Proxy([] as ReturnType<typeof getBuyerAttention>, {
  get(_t, prop) {
    const data = getBuyerAttention();
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});
export const supplierActivity = new Proxy([] as ReturnType<typeof getSupplierActivity>, {
  get(_t, prop) {
    const data = getSupplierActivity();
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});
export const supplierAttention = new Proxy([] as ReturnType<typeof getSupplierAttention>, {
  get(_t, prop) {
    const data = getSupplierAttention();
    const value = (data as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as Function).bind(data) : value;
  },
});

export function mockMaterials(query?: MaterialQuery) {
  return listMaterials(query);
}
export function mockSuppliers() {
  return listSuppliers();
}
export function mockSupplier(id: string) {
  return getSupplier(id);
}
export function mockOrganizations() {
  return listOrganizations();
}
export function mockUsers() {
  return listUsers();
}
export function mockRFQs() {
  return listRFQs();
}
export function mockQuotations() {
  return listQuotations();
}
export function mockQuotation(id: string) {
  return getQuotation(id);
}
export function mockPurchaseOrders() {
  return listPurchaseOrders();
}
export function mockPurchaseOrder(id: string) {
  return getPurchaseOrder(id);
}
export function mockNegotiation(quotationId: string) {
  return getNegotiation(quotationId);
}
export function mockSignIn({ email, password }: { email: string; password?: string }) {
  return signInStore(email, password ?? 'demo');
}
export function mockRegister(payload: { name: string; email: string; role: User['role']; organizationName: string }) {
  const initials = payload.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const user: User = {
    id: 'u-new',
    name: payload.name,
    email: payload.email,
    role: payload.role,
    organizationId: payload.role === 'admin' ? undefined : 'org-new',
    organizationName: payload.organizationName,
    status: 'active',
    createdAt: new Date().toISOString(),
    initials,
  };
  return { user, token: 'demo-token-new' };
}
