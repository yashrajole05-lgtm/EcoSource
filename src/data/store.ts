import type {
  User,
  StoredUser,
  UserRole,
  Material,
  MaterialQuery,
  Organization,
  RFQ,
  Quotation,
  PurchaseOrder,
  Negotiation,
  NegotiationMessage,
  Payment,
  Shipment,
  ShipmentStatus,
  Review,
  BiogasRequest,
  Lead,
  LeadStatus,
  AppNotification,
  ProductCategory,
  AuditEvent,
  OtpSession,
  ChatConversation,
  ChatMessage,
} from '@/types';
import { createSeed, OTP_CONFIG, type DemoDB } from './seed';

const KEY = 'ecosource.demo.db.v3';

function load(): DemoDB {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as DemoDB;
  } catch {
    /* reseed */
  }
  const seed = createSeed();
  localStorage.setItem(KEY, JSON.stringify(seed));
  return seed;
}

let db: DemoDB | null = null;

export function getDb(): DemoDB {
  if (!db) db = load();
  return db;
}

export function saveDb() {
  if (!db) return;
  localStorage.setItem(KEY, JSON.stringify(db));
}

export function resetDemoData() {
  db = createSeed();
  saveDb();
}

function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function publicUser(u: StoredUser): User {
  const { password: _p, ...rest } = u;
  return rest;
}

function audit(actor: string, action: string, target: string) {
  getDb().audit.unshift({
    id: uid('aud'),
    actor,
    action,
    target,
    timestamp: new Date().toISOString(),
  });
}

function notifyUser(userId: string, title: string, body: string, link?: string) {
  getDb().notifications.unshift({
    id: uid('n'),
    userId,
    title,
    body,
    link,
    read: false,
    createdAt: new Date().toISOString(),
  });
}

export function listMaterials(query?: MaterialQuery): Material[] {
  let list = getDb().materials.filter((m) => m.listingStatus !== 'inactive' && m.listingStatus !== 'draft');
  if (query?.search) {
    const s = query.search.toLowerCase();
    list = list.filter(
      (m) =>
        m.name.toLowerCase().includes(s) ||
        m.category.toLowerCase().includes(s) ||
        m.supplierName.toLowerCase().includes(s) ||
        m.location.toLowerCase().includes(s)
    );
  }
  if (query?.category && query.category !== 'all' && query.category !== 'All') {
    list = list.filter((m) => m.category === query.category);
  }
  if (query?.pricingType && query.pricingType !== 'all') list = list.filter((m) => m.pricingType === query.pricingType);
  if (query?.availability && query.availability !== 'all') list = list.filter((m) => m.availability === query.availability);
  if (query?.supplierVerified === 'verified') list = list.filter((m) => m.supplierVerified);
  if (query?.location) list = list.filter((m) => m.location.toLowerCase().includes(query.location!.toLowerCase()));
  if (query?.minPrice != null) list = list.filter((m) => m.price >= query.minPrice!);
  if (query?.maxPrice != null) list = list.filter((m) => m.price <= query.maxPrice!);
  if (query?.sort === 'price') list = [...list].sort((a, b) => a.price - b.price);
  if (query?.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  if (query?.sort === 'sustainability') list = [...list].sort((a, b) => b.sustainabilityScore - a.sustainabilityScore);
  if (query?.sort === 'rating') list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  if (query?.sort === 'newest') list = [...list].sort((a, b) => +new Date(b.createdAt ?? 0) - +new Date(a.createdAt ?? 0));
  return list;
}

export function getMaterial(id: string) {
  return getDb().materials.find((m) => m.id === id);
}

export function listAllMaterials() {
  return [...getDb().materials];
}

export function listSupplierMaterials(supplierId: string) {
  return getDb().materials.filter((m) => m.supplierId === supplierId);
}

export function saveMaterial(input: Partial<Material> & { supplierId: string; supplierName: string }, actor: string) {
  const dbx = getDb();
  if (input.id) {
    const idx = dbx.materials.findIndex((m) => m.id === input.id && m.supplierId === input.supplierId);
    if (idx >= 0) {
      dbx.materials[idx] = { ...dbx.materials[idx], ...input };
      audit(actor, 'Updated product', dbx.materials[idx].name);
      saveDb();
      return dbx.materials[idx];
    }
  }
  const created: Material = {
    id: uid('mat'),
    name: input.name ?? '',
    category: input.category ?? '',
    supplierId: input.supplierId,
    supplierName: input.supplierName,
    supplierVerified: input.supplierVerified ?? false,
    location: input.location ?? '',
    price: input.price ?? 0,
    uom: input.uom ?? 'MT',
    moq: input.moq ?? 1,
    availableStock: input.availableStock ?? 0,
    grade: input.grade ?? '',
    certifications: input.certifications ?? [],
    renewableSource: input.renewableSource ?? '',
    sustainabilityScore: input.sustainabilityScore ?? 0,
    pricingType: input.pricingType ?? 'spot',
    availability: input.availability ?? 'in-stock',
    leadTime: input.leadTime ?? '',
    composition: input.composition,
    moisture: input.moisture,
    density: input.density,
    packaging: input.packaging,
    description: input.description,
    images: input.images ?? [],
    calorificValue: input.calorificValue,
    ashContent: input.ashContent,
    deliveryAvailable: input.deliveryAvailable ?? false,
    listingStatus: input.listingStatus ?? 'active',
    featured: false,
    trending: false,
    createdAt: new Date().toISOString(),
    rating: 0,
    reviewCount: 0,
  };
  dbx.materials.unshift(created);
  audit(actor, 'Created product', created.name);
  saveDb();
  return created;
}

export function setMaterialStatus(id: string, listingStatus: Material['listingStatus'], actor: string) {
  const m = getDb().materials.find((x) => x.id === id);
  if (!m) return;
  m.listingStatus = listingStatus;
  audit(actor, 'Updated product status', m.name);
  saveDb();
}

export function listCategories(includeInactive = false) {
  return getDb().categories.filter((c) => includeInactive || c.active);
}

export function saveCategory(cat: Partial<ProductCategory> & { name: string }, actor: string) {
  const dbx = getDb();
  if (cat.id) {
    const existing = dbx.categories.find((c) => c.id === cat.id);
    if (existing) Object.assign(existing, cat);
    audit(actor, 'Updated category', cat.name);
    saveDb();
    return existing;
  }
  const created: ProductCategory = {
    id: uid('cat'),
    name: cat.name,
    slug: cat.slug ?? cat.name.toLowerCase().replace(/\s+/g, '-'),
    description: cat.description ?? '',
    image: cat.image ?? '',
    active: cat.active ?? true,
  };
  dbx.categories.push(created);
  audit(actor, 'Created category', created.name);
  saveDb();
  return created;
}

export function listSuppliers() {
  return getDb().organizations.filter((o) => o.type === 'supplier');
}

export function getSupplier(id: string) {
  return getDb().organizations.find((o) => o.id === id);
}

export function listOrganizations() {
  return [...getDb().organizations];
}

export function updateOrganization(id: string, patch: Partial<Organization>, actor: string) {
  const org = getDb().organizations.find((o) => o.id === id);
  if (!org) return;
  Object.assign(org, patch);
  audit(actor, 'Updated organization', org.name);
  saveDb();
  return org;
}

export function listUsers() {
  return getDb().users.map(publicUser);
}

export function getUserById(id: string) {
  const u = getDb().users.find((x) => x.id === id);
  return u ? publicUser(u) : undefined;
}

export function setUserStatus(id: string, status: User['status'], actor: string) {
  const u = getDb().users.find((x) => x.id === id);
  if (!u) return;
  u.status = status;
  audit(actor, `Set user ${status}`, u.email);
  saveDb();
}

export function signInStore(email: string, password: string): { user: User; token: string } {
  const user = getDb().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== password) {
    throw new Error('Invalid credentials');
  }
  if (user.status !== 'active') throw new Error('Account is inactive');
  if (!user.emailVerified || !user.mobileVerified) {
    throw new Error('Account verification pending');
  }
  return { user: publicUser(user), token: 'demo-token-' + user.id };
}

export function startRegistration(payload: {
  name: string;
  email: string;
  password: string;
  phone: string;
  countryCode: string;
  organizationName: string;
  businessType: string;
  address: string;
  roles: UserRole[];
}): OtpSession {
  if (payload.roles.includes('admin')) throw new Error('Admin accounts cannot be registered publicly');
  if (getDb().users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
    throw new Error('An account with this email already exists');
  }
  const session: OtpSession = {
    id: uid('otp'),
    email: payload.email,
    phone: payload.phone,
    emailOtp: String(Math.floor(100000 + Math.random() * 900000)),
    mobileOtp: String(Math.floor(100000 + Math.random() * 900000)),
    emailVerified: false,
    mobileVerified: false,
    expiresAt: Date.now() + OTP_CONFIG.expiryMs,
    resendCount: 0,
    lastSentAt: Date.now(),
    payload,
  };
  getDb().otpSessions = getDb().otpSessions.filter((s) => s.email !== payload.email);
  getDb().otpSessions.push(session);
  saveDb();
  return session;
}

export function getOtpSession(id: string) {
  return getDb().otpSessions.find((s) => s.id === id);
}

export function resendOtp(id: string, channel: 'email' | 'mobile') {
  const s = getOtpSession(id);
  if (!s) throw new Error('Verification session not found');
  if (s.resendCount >= OTP_CONFIG.resendLimit && Date.now() - s.lastSentAt < OTP_CONFIG.resendWindowMs) {
    throw new Error('Resend limit reached. Try again later.');
  }
  if (Date.now() - s.lastSentAt > OTP_CONFIG.resendWindowMs) s.resendCount = 0;
  s.resendCount += 1;
  s.lastSentAt = Date.now();
  s.expiresAt = Date.now() + OTP_CONFIG.expiryMs;
  if (channel === 'email') s.emailOtp = String(Math.floor(100000 + Math.random() * 900000));
  else s.mobileOtp = String(Math.floor(100000 + Math.random() * 900000));
  saveDb();
  return s;
}

export function verifyOtp(id: string, channel: 'email' | 'mobile', code: string, bypass = false) {
  const s = getOtpSession(id);
  if (!s) throw new Error('Verification session not found');
  if (!bypass && Date.now() > s.expiresAt) throw new Error('OTP has expired. Please resend.');
  if (channel === 'email') {
    if (!bypass && s.emailOtp !== code) throw new Error('Invalid email OTP');
    s.emailVerified = true;
  } else {
    if (!bypass && s.mobileOtp !== code) throw new Error('Invalid mobile OTP');
    s.mobileVerified = true;
  }
  saveDb();
  return s;
}

export function completeRegistration(sessionId: string): { user: User; token: string } {
  const s = getOtpSession(sessionId);
  if (!s || !s.emailVerified || !s.mobileVerified) throw new Error('Complete email and mobile verification first');
  const p = s.payload as {
    name: string; email: string; password: string; phone: string; countryCode: string;
    organizationName: string; businessType: string; address: string; roles: UserRole[];
  };
  const roles = p.roles.filter((r) => r !== 'admin');
  const role = roles[0] ?? 'buyer';
  const orgId = uid('org');
  const orgType = role === 'logistics' ? 'logistics' : role === 'supplier' ? 'supplier' : 'buyer';
  getDb().organizations.push({
    id: orgId,
    name: p.organizationName,
    type: orgType,
    location: p.address,
    country: 'India',
    industry: p.businessType,
    verification: role === 'supplier' ? 'pending' : 'unverified',
    materialsCount: 0,
    status: 'pending',
    createdAt: new Date().toISOString(),
    address: p.address,
    contactEmail: p.email,
    contactPhone: `${p.countryCode} ${p.phone}`,
  });
  const initials = p.name.split(' ').map((x) => x[0]).slice(0, 2).join('').toUpperCase();
  const user: StoredUser = {
    id: uid('u'),
    name: p.name,
    email: p.email,
    password: p.password,
    role,
    roles,
    organizationId: orgId,
    organizationName: p.organizationName,
    status: 'active',
    createdAt: new Date().toISOString(),
    initials,
    phone: p.phone,
    countryCode: p.countryCode,
    emailVerified: true,
    mobileVerified: true,
    businessType: p.businessType,
    address: p.address,
    onboardingComplete: false,
  };
  getDb().users.push(user);
  getDb().otpSessions = getDb().otpSessions.filter((x) => x.id !== sessionId);
  audit(p.name, 'Registered account', p.email);
  saveDb();
  return { user: publicUser(user), token: 'demo-token-' + user.id };
}

export function completeOnboarding(userId: string) {
  const u = getDb().users.find((x) => x.id === userId);
  if (u) {
    u.onboardingComplete = true;
    saveDb();
    return publicUser(u);
  }
  return undefined;
}

export function updateUserProfile(
  userId: string,
  patch: Partial<Pick<User, 'name' | 'phone' | 'countryCode' | 'businessType' | 'address' | 'organizationName'>>
) {
  const u = getDb().users.find((x) => x.id === userId);
  if (!u) throw new Error('User not found');
  Object.assign(u, patch);
  if (patch.name) {
    u.initials = patch.name.split(' ').map((x) => x[0]).slice(0, 2).join('').toUpperCase() || u.initials;
  }
  if (u.organizationId) {
    const org = getDb().organizations.find((o) => o.id === u.organizationId);
    if (org) {
      if (patch.organizationName) org.name = patch.organizationName;
      if (patch.address) {
        org.address = patch.address;
        org.location = patch.address;
      }
      if (patch.phone) org.contactPhone = `${u.countryCode ?? '+91'} ${patch.phone}`;
    }
  }
  audit(u.name, 'Updated profile settings', u.email);
  saveDb();
  return publicUser(u);
}

export function changeUserPassword(userId: string, currentPassword: string, newPassword: string) {
  const u = getDb().users.find((x) => x.id === userId);
  if (!u) throw new Error('User not found');
  if (u.password !== currentPassword) throw new Error('Current password is incorrect');
  if (newPassword.length < 8) throw new Error('New password must be at least 8 characters');
  u.password = newPassword;
  audit(u.name, 'Changed password', u.email);
  saveDb();
}

export function requestPasswordReset(email: string) {
  const user = getDb().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  sessionStorage.setItem('ecosource.reset', JSON.stringify({ email, otp, expiresAt: Date.now() + OTP_CONFIG.expiryMs, exists: !!user }));
  return { otp, exists: !!user };
}

export function resetPassword(email: string, otp: string, password: string, bypass = false) {
  const raw = sessionStorage.getItem('ecosource.reset');
  if (!raw) throw new Error('Reset session expired');
  const data = JSON.parse(raw) as { email: string; otp: string; expiresAt: number };
  if (data.email.toLowerCase() !== email.toLowerCase()) throw new Error('Email does not match');
  if (!bypass && Date.now() > data.expiresAt) throw new Error('OTP expired');
  if (!bypass && data.otp !== otp) throw new Error('Invalid OTP');
  const user = getDb().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) throw new Error('Account not found');
  user.password = password;
  saveDb();
}

function currentUser(): User | null {
  try {
    const raw = sessionStorage.getItem('ecosource.user');
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function listRFQs(user = currentUser()): RFQ[] {
  const all = [...getDb().rfqs];
  if (!user) return all.filter((r) => r.status !== 'draft');
  if (user.role === 'admin') return all;
  if (user.role === 'buyer' || user.roles?.includes('buyer')) {
    if (user.role === 'buyer') return all.filter((r) => r.buyerId === user.id || r.buyerOrgId === user.organizationId || r.createdBy === user.name);
  }
  if (user.role === 'supplier') {
    return all.filter((r) => r.status !== 'draft' && (r.invitedSuppliers.includes(user.organizationId ?? '') || r.status === 'open' || r.status === 'responses-received'));
  }
  return all;
}

export function getRFQ(id: string) {
  return getDb().rfqs.find((r) => r.id === id);
}

export function createRFQ(payload: Partial<RFQ>, user: User, asDraft: boolean): RFQ {
  const rfq: RFQ = {
    id: 'RFQ-' + Math.floor(2000 + Math.random() * 7000),
    title: payload.title ?? 'Untitled RFQ',
    description: payload.description,
    status: asDraft ? 'draft' : 'open',
    materials: payload.materials ?? [],
    invitedSuppliers: payload.invitedSuppliers ?? [],
    invitedSupplierNames: payload.invitedSupplierNames ?? [],
    deadline: payload.deadline ?? new Date().toISOString(),
    targetDeliveryDate: payload.targetDeliveryDate,
    deliveryLocation: payload.deliveryLocation,
    paymentTerms: payload.paymentTerms,
    packagingRequirements: payload.packagingRequirements,
    qualityRequirements: payload.qualityRequirements,
    responseCount: 0,
    createdAt: new Date().toISOString(),
    createdBy: user.name,
    buyerId: user.id,
    buyerOrgId: user.organizationId,
    buyerName: user.organizationName,
  };
  getDb().rfqs.unshift(rfq);
  audit(user.name, asDraft ? 'Saved RFQ draft' : 'Published RFQ', rfq.id);
  saveDb();
  return rfq;
}

export function updateRFQ(id: string, patch: Partial<RFQ>, user: User) {
  const rfq = getDb().rfqs.find((r) => r.id === id);
  if (!rfq) throw new Error('RFQ not found');
  if (user.role !== 'admin' && rfq.buyerId && rfq.buyerId !== user.id) throw new Error('Not authorised');
  Object.assign(rfq, patch);
  audit(user.name, 'Updated RFQ', id);
  saveDb();
  return rfq;
}

export function listQuotations(user = currentUser()): Quotation[] {
  const all = [...getDb().quotations];
  if (!user || user.role === 'admin') return all;
  if (user.role === 'supplier') return all.filter((q) => q.supplierId === user.organizationId);
  if (user.role === 'buyer') {
    const myRfqIds = new Set(listRFQs(user).map((r) => r.id));
    return all.filter((q) => myRfqIds.has(q.rfqId));
  }
  return all;
}

export function getQuotation(id: string) {
  return getDb().quotations.find((q) => q.id === id);
}

export function quotationsForRFQ(rfqId: string) {
  return getDb().quotations.filter((q) => q.rfqId === rfqId);
}

export function createQuotation(payload: Partial<Quotation>, user: User): Quotation {
  const rfq = payload.rfqId ? getRFQ(payload.rfqId) : undefined;
  const org = getSupplier(user.organizationId ?? '');
  const lines = payload.lines ?? [];
  const subtotal = payload.subtotal ?? lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);
  const tax = payload.tax ?? Math.round(subtotal * 0.18);
  const shipping = payload.shipping ?? 0;
  const q: Quotation = {
    id: 'QUO-' + Math.floor(9000 + Math.random() * 900),
    rfqId: payload.rfqId ?? '',
    rfqTitle: payload.rfqTitle ?? rfq?.title ?? '',
    supplierId: user.organizationId ?? '',
    supplierName: user.organizationName ?? org?.name ?? '',
    supplierVerified: org?.verification === 'verified',
    lines,
    subtotal,
    tax,
    shipping,
    total: payload.total ?? subtotal + tax + shipping,
    leadTime: payload.leadTime ?? lines[0]?.leadTime ?? '',
    paymentTerms: payload.paymentTerms ?? 'Net 30',
    deliveryTerms: payload.deliveryTerms ?? '',
    validUntil: payload.validUntil ?? new Date(Date.now() + 14 * 86400000).toISOString(),
    sustainabilityScore: payload.sustainabilityScore ?? 85,
    status: 'submitted',
    receivedAt: new Date().toISOString(),
    notes: payload.notes,
  };
  getDb().quotations.unshift(q);
  if (rfq) {
    rfq.responseCount += 1;
    rfq.status = 'responses-received';
    if (rfq.buyerId) notifyUser(rfq.buyerId, 'Quotation received', `${q.supplierName} submitted ${q.id} for ${rfq.id}`, '/app/quotations');
  }
  audit(user.name, 'Submitted quotation', q.id);
  saveDb();
  return q;
}

export function setQuotationStatus(id: string, status: Quotation['status'], user: User) {
  const q = getQuotation(id);
  if (!q) throw new Error('Quotation not found');
  q.status = status;
  audit(user.name, `Quotation ${status}`, id);
  saveDb();
  return q;
}

export function acceptQuotation(id: string, user: User): PurchaseOrder {
  const q = getQuotation(id);
  if (!q) throw new Error('Quotation not found');
  q.status = 'accepted';
  const rfq = getRFQ(q.rfqId);
  if (rfq) rfq.status = 'awarded';
  getDb().quotations.filter((x) => x.rfqId === q.rfqId && x.id !== q.id && x.status !== 'accepted').forEach((x) => {
    if (x.status !== 'rejected') x.status = 'rejected';
  });
  const po: PurchaseOrder = {
    id: uid('po'),
    poNumber: 'PO-' + Math.floor(3000 + Math.random() * 900),
    rfqId: q.rfqId,
    supplierId: q.supplierId,
    supplierName: q.supplierName,
    buyerName: user.organizationName ?? user.name,
    buyerId: user.id,
    buyerOrgId: user.organizationId,
    lines: q.lines.map((l) => ({ materialName: l.materialName, quantity: l.quantity, uom: l.uom, unitPrice: l.unitPrice, total: l.quantity * l.unitPrice })),
    value: q.total,
    issueDate: new Date().toISOString(),
    deliveryDate: rfq?.targetDeliveryDate ?? new Date(Date.now() + 21 * 86400000).toISOString(),
    status: 'issued',
    fulfillmentPercent: 0,
    batches: [],
    paymentTerms: q.paymentTerms,
    deliveryLocation: rfq?.deliveryLocation,
    quotationId: q.id,
    timeline: [
      { label: 'Quotation accepted', at: new Date().toISOString() },
      { label: 'Purchase order issued', at: new Date().toISOString() },
    ],
  };
  getDb().purchaseOrders.unshift(po);
  getDb().payments.unshift({
    id: uid('pay'),
    orderId: po.id,
    poNumber: po.poNumber,
    buyerId: user.id,
    buyerName: po.buyerName,
    supplierName: po.supplierName,
    amount: po.value,
    gst: Math.round(po.value * 0.18),
    status: 'pending',
    method: 'NEFT',
    invoiceNumber: 'INV-' + po.poNumber,
    createdAt: new Date().toISOString(),
    refundStatus: 'none',
  });
  const sellerUser = getDb().users.find((u) => u.organizationId === q.supplierId);
  if (sellerUser) notifyUser(sellerUser.id, 'Purchase order issued', `${po.poNumber} issued by ${po.buyerName}`, '/app/supplier/orders');
  audit(user.name, 'Accepted quotation', id);
  saveDb();
  return po;
}

export function listPurchaseOrders(user = currentUser()): PurchaseOrder[] {
  const all = [...getDb().purchaseOrders];
  if (!user || user.role === 'admin') return all;
  if (user.role === 'supplier') return all.filter((p) => p.supplierId === user.organizationId);
  if (user.role === 'buyer') return all.filter((p) => p.buyerId === user.id || p.buyerOrgId === user.organizationId || p.buyerName === user.organizationName);
  if (user.role === 'logistics') return all;
  return all;
}

export function getPurchaseOrder(id: string) {
  return getDb().purchaseOrders.find((p) => p.id === id || p.poNumber === id);
}

export function updatePurchaseOrder(id: string, patch: Partial<PurchaseOrder>, actor: string) {
  const po = getPurchaseOrder(id);
  if (!po) throw new Error('Order not found');
  Object.assign(po, patch);
  po.timeline = [...(po.timeline ?? []), { label: `Status: ${patch.status ?? po.status}`, at: new Date().toISOString() }];
  audit(actor, 'Updated order', po.poNumber);
  saveDb();
  return po;
}

export function acceptPOStore(poId: string, actor: string) {
  const po = updatePurchaseOrder(poId, { status: 'supplier-accepted' }, actor);
  const existing = getDb().shipments.find((s) => s.orderId === po.id);
  if (!existing) {
    const shipment: Shipment = {
      id: uid('shp'),
      trackingNumber: 'ES-TRK-' + Math.floor(11000 + Math.random() * 8000),
      orderId: po.id,
      poNumber: po.poNumber,
      buyerId: po.buyerId ?? '',
      buyerName: po.buyerName,
      sellerId: po.supplierId,
      sellerName: po.supplierName,
      pickupLocation: getSupplier(po.supplierId)?.location ?? 'India',
      destination: po.deliveryLocation ?? 'India',
      materialType: po.lines[0]?.materialName ?? 'Biomass',
      quantity: po.lines.reduce((s, l) => s + l.quantity, 0),
      uom: po.lines[0]?.uom ?? 'MT',
      estimatedWeight: `${po.lines.reduce((s, l) => s + l.quantity, 0)} ${po.lines[0]?.uom ?? 'MT'}`,
      deadline: po.deliveryDate,
      requirements: 'Covered vehicle, moisture protection',
      status: 'requested',
      notes: [],
      events: [{ status: 'requested', at: new Date().toISOString() }],
      transportFee: Math.round(po.value * 0.04),
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
    };
    getDb().shipments.unshift(shipment);
    saveDb();
  }
  return po;
}

export function rejectPOStore(poId: string, reason: string, actor: string) {
  return updatePurchaseOrder(poId, { status: 'supplier-rejected' }, actor + (reason ? ` (${reason})` : ''));
}

export function cancelPOStore(poId: string, actor: string) {
  const po = getPurchaseOrder(poId);
  if (!po) throw new Error('Order not found');
  if (!['draft', 'issued', 'supplier-accepted'].includes(po.status)) throw new Error('This order can no longer be cancelled');
  return updatePurchaseOrder(poId, { status: 'cancelled' }, actor);
}

export function dispatchBatchStore(poId: string, payload: { quantity: number; trackingNumber?: string }, actor: string) {
  const po = getPurchaseOrder(poId);
  if (!po) throw new Error('Order not found');
  po.batches.push({
    id: uid('b'),
    batchNumber: 'B-' + String(po.batches.length + 1).padStart(3, '0'),
    quantity: payload.quantity,
    trackingNumber: payload.trackingNumber,
    status: 'dispatched',
    dispatchedAt: new Date().toISOString(),
  });
  const totalQty = po.lines.reduce((s, l) => s + l.quantity, 0) || 1;
  const dispatched = po.batches.reduce((s, b) => s + b.quantity, 0);
  po.fulfillmentPercent = Math.min(100, Math.round((dispatched / totalQty) * 100));
  if (po.fulfillmentPercent >= 100) po.status = 'fulfilled';
  audit(actor, 'Dispatched batch', po.poNumber);
  saveDb();
  return po;
}

export function getNegotiation(quotationId: string): Negotiation | undefined {
  let n = getDb().negotiations.find((x) => x.quotationId === quotationId);
  if (!n) {
    const q = getQuotation(quotationId);
    if (!q) return undefined;
    n = {
      id: uid('neg'),
      quotationId,
      rfqTitle: q.rfqTitle,
      supplierName: q.supplierName,
      status: 'active',
      messages: [],
      currentTerms: {
        unitPrice: q.lines[0]?.unitPrice ?? 0,
        quantity: q.lines[0]?.quantity ?? 0,
        leadTime: q.leadTime,
        paymentTerms: q.paymentTerms,
        deliveryTerms: q.deliveryTerms,
      },
      updatedAt: new Date().toISOString(),
    };
    getDb().negotiations.push(n);
    saveDb();
  }
  return n;
}

export function sendNegotiation(quotationId: string, payload: { type: NegotiationMessage['type']; content: string; offer?: NegotiationMessage['offer'] }, user: User) {
  const n = getNegotiation(quotationId);
  if (!n) throw new Error('Negotiation not found');
  n.messages.push({
    id: uid('m'),
    author: user.role === 'buyer' ? 'buyer' : 'supplier',
    authorName: user.name,
    type: payload.type,
    content: payload.content,
    offer: payload.offer,
    timestamp: new Date().toISOString(),
  });
  if (payload.offer?.unitPrice) n.currentTerms.unitPrice = payload.offer.unitPrice;
  if (payload.offer?.leadTime) n.currentTerms.leadTime = payload.offer.leadTime;
  if (payload.offer?.paymentTerms) n.currentTerms.paymentTerms = payload.offer.paymentTerms;
  if (payload.offer?.deliveryTerms) n.currentTerms.deliveryTerms = payload.offer.deliveryTerms;
  if (payload.type === 'acceptance') n.status = 'accepted';
  if (payload.type === 'rejection') n.status = 'rejected';
  n.updatedAt = new Date().toISOString();
  const q = getQuotation(quotationId);
  if (q && payload.type === 'counter-offer') q.status = 'negotiating';
  audit(user.name, 'Negotiation update', quotationId);
  saveDb();
  return n;
}

export function listPayments(user = currentUser()): Payment[] {
  const all = [...getDb().payments];
  if (!user || user.role === 'admin') return all;
  if (user.role === 'buyer') return all.filter((p) => p.buyerId === user.id || p.buyerName === user.organizationName);
  if (user.role === 'supplier') return all.filter((p) => p.supplierName === user.organizationName);
  return all;
}

export function markPayment(id: string, status: Payment['status'], actor: string) {
  const p = getDb().payments.find((x) => x.id === id);
  if (!p) return;
  p.status = status;
  if (status === 'successful') p.paidAt = new Date().toISOString();
  audit(actor, `Payment ${status}`, p.invoiceNumber);
  saveDb();
}

export function listShipments(user = currentUser()): Shipment[] {
  const all = [...getDb().shipments];
  if (!user || user.role === 'admin') return all;
  if (user.role === 'buyer') return all.filter((s) => s.buyerId === user.id || s.buyerName === user.organizationName);
  if (user.role === 'supplier') return all.filter((s) => s.sellerId === user.organizationId);
  if (user.role === 'logistics') {
    return all.filter((s) => s.status === 'requested' || s.logisticsPartnerId === user.organizationId);
  }
  return all;
}

export function getShipment(id: string) {
  return getDb().shipments.find((s) => s.id === id || s.trackingNumber === id);
}

export function acceptJob(id: string, user: User) {
  const s = getShipment(id);
  if (!s) throw new Error('Job not found');
  if (s.status !== 'requested') throw new Error('Job is no longer available');
  s.status = 'assigned';
  s.logisticsPartnerId = user.organizationId;
  s.logisticsPartnerName = user.organizationName;
  s.events.push({ status: 'assigned', at: new Date().toISOString(), note: `Accepted by ${user.organizationName}` });
  audit(user.name, 'Accepted transport job', s.trackingNumber);
  saveDb();
  return s;
}

export function rejectJob(id: string, user: User) {
  const s = getShipment(id);
  if (!s) throw new Error('Job not found');
  s.notes.push(`Declined by ${user.organizationName} on ${new Date().toLocaleDateString('en-IN')}`);
  audit(user.name, 'Declined transport job', s.trackingNumber);
  saveDb();
  return s;
}

export function assignShipmentDetails(id: string, details: { vehicleNumber: string; driverName: string; driverPhone: string }, user: User) {
  const s = getShipment(id);
  if (!s) throw new Error('Shipment not found');
  if (s.logisticsPartnerId !== user.organizationId) throw new Error('Not authorised');
  Object.assign(s, details);
  saveDb();
  return s;
}

const NEXT: Record<ShipmentStatus, ShipmentStatus | null> = {
  requested: 'assigned',
  assigned: 'picked-up',
  'picked-up': 'in-transit',
  'in-transit': 'delivered',
  delivered: null,
  cancelled: null,
};

export function advanceShipment(id: string, note: string, user: User) {
  const s = getShipment(id);
  if (!s) throw new Error('Shipment not found');
  if (user.role === 'logistics' && s.logisticsPartnerId !== user.organizationId) throw new Error('Not authorised');
  const next = NEXT[s.status];
  if (!next) throw new Error('Shipment cannot progress further');
  s.status = next;
  s.events.push({ status: next, at: new Date().toISOString(), note });
  if (note) s.notes.push(note);
  const po = getPurchaseOrder(s.orderId);
  if (po) {
    if (next === 'picked-up') po.fulfillmentPercent = Math.max(po.fulfillmentPercent, 35);
    if (next === 'in-transit') po.fulfillmentPercent = Math.max(po.fulfillmentPercent, 65);
    if (next === 'delivered') {
      po.fulfillmentPercent = 100;
      po.status = 'fulfilled';
    }
  }
  if (s.buyerId) notifyUser(s.buyerId, 'Shipment update', `${s.trackingNumber} is now ${next}`, `/app/shipments/${s.id}`);
  audit(user.name, `Shipment ${next}`, s.trackingNumber);
  saveDb();
  return s;
}

export function submitPOD(id: string, pod: Shipment['proofOfDelivery'], user: User) {
  const s = getShipment(id);
  if (!s) throw new Error('Shipment not found');
  if (s.logisticsPartnerId !== user.organizationId) throw new Error('Not authorised');
  s.proofOfDelivery = pod;
  s.status = 'delivered';
  s.events.push({ status: 'delivered', at: new Date().toISOString(), note: 'Proof of delivery submitted' });
  s.paymentStatus = 'paid';
  audit(user.name, 'Submitted proof of delivery', s.trackingNumber);
  saveDb();
  return s;
}

export function listReviews(materialId?: string) {
  const all = getDb().reviews;
  return materialId ? all.filter((r) => r.materialId === materialId && r.status === 'published') : [...all];
}

export function addReview(input: Omit<Review, 'id' | 'createdAt' | 'status'>) {
  const review: Review = { ...input, id: uid('rev'), createdAt: new Date().toISOString(), status: 'published' };
  getDb().reviews.unshift(review);
  const mat = getMaterial(input.materialId);
  if (mat) {
    const related = getDb().reviews.filter((r) => r.materialId === mat.id && r.status === 'published');
    mat.reviewCount = related.length;
    mat.rating = Math.round((related.reduce((s, r) => s + r.rating, 0) / related.length) * 10) / 10;
  }
  saveDb();
  return review;
}

export function moderateReview(id: string, status: Review['status'], actor: string) {
  const r = getDb().reviews.find((x) => x.id === id);
  if (!r) return;
  r.status = status;
  audit(actor, `Review ${status}`, r.materialName);
  saveDb();
}

export function listBiogasGuides(all = false) {
  return getDb().biogasGuides.filter((g) => all || g.published);
}

export function saveBiogasGuide(guide: Partial<BiogasRequest> | Record<string, unknown>, actor: string) {
  const dbx = getDb();
  const g = guide as { id?: string; title: string; category: string; summary: string; body: string; image?: string; published?: boolean };
  if (g.id) {
    const existing = dbx.biogasGuides.find((x) => x.id === g.id);
    if (existing) Object.assign(existing, g);
    audit(actor, 'Updated biogas guide', g.title);
    saveDb();
    return existing;
  }
  const created = { id: uid('bg'), title: g.title, category: g.category, summary: g.summary, body: g.body, image: g.image ?? '', published: g.published ?? true };
  dbx.biogasGuides.unshift(created);
  audit(actor, 'Created biogas guide', created.title);
  saveDb();
  return created;
}

export function listBiogasRequests(user = currentUser()): BiogasRequest[] {
  const all = [...getDb().biogasRequests];
  if (!user || user.role === 'admin') return all;
  return all.filter((r) => r.buyerId === user.id);
}

export function createBiogasRequest(input: Omit<BiogasRequest, 'id' | 'status' | 'progress' | 'updates' | 'createdAt'>) {
  const req: BiogasRequest = {
    ...input,
    id: 'BIO-' + Math.floor(1000 + Math.random() * 8000),
    status: 'submitted',
    progress: 5,
    updates: [{ at: new Date().toISOString(), note: 'Request submitted', progress: 5 }],
    createdAt: new Date().toISOString(),
  };
  getDb().biogasRequests.unshift(req);
  notifyUser('u-6', 'New biogas request', `${req.companyName} requested ${req.plantType}`, '/app/admin/biogas');
  saveDb();
  return req;
}

export function updateBiogasRequest(id: string, patch: Partial<BiogasRequest>, note: string, actor: string) {
  const r = getDb().biogasRequests.find((x) => x.id === id);
  if (!r) throw new Error('Request not found');
  Object.assign(r, patch);
  if (note) r.updates.push({ at: new Date().toISOString(), note, progress: r.progress });
  audit(actor, 'Updated biogas request', id);
  saveDb();
  return r;
}

export function listLeads() {
  return [...getDb().leads];
}

export function createLead(input: Omit<Lead, 'id' | 'status' | 'createdAt'>): Lead {
  const prefix = input.type === 'buyer' ? 'LEAD-B' : input.type === 'supplier' ? 'LEAD-S' : 'LEAD-L';
  const lead: Lead = {
    ...input,
    id: `${prefix}-${Math.floor(1000 + Math.random() * 8000)}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  getDb().leads.unshift(lead);
  notifyUser('u-6', 'New lead captured', `${lead.id} · ${lead.companyName}`, '/app/admin/leads');
  audit('EcoBot', 'Created lead', lead.id);
  saveDb();
  return lead;
}

export function updateLead(id: string, patch: Partial<Lead>, actor: string) {
  const lead = getDb().leads.find((l) => l.id === id);
  if (!lead) return;
  Object.assign(lead, patch);
  audit(actor, 'Updated lead', id);
  saveDb();
  return lead;
}

export function listNotifications(userId: string): AppNotification[] {
  return getDb().notifications.filter((n) => n.userId === userId);
}

export function markNotificationRead(id: string) {
  const n = getDb().notifications.find((x) => x.id === id);
  if (n) n.read = true;
  saveDb();
}

export function markAllNotificationsRead(userId: string) {
  getDb().notifications.filter((n) => n.userId === userId).forEach((n) => { n.read = true; });
  saveDb();
}

export function listAudit(): AuditEvent[] {
  return [...getDb().audit];
}

export function getCompare(userId: string) {
  return getDb().compare[userId] ?? [];
}

export function toggleCompare(userId: string, materialId: string) {
  const current = getCompare(userId);
  const next = current.includes(materialId) ? current.filter((id) => id !== materialId) : [...current, materialId].slice(-4);
  getDb().compare[userId] = next;
  saveDb();
  return next;
}

export function saveConversation(conv: ChatConversation) {
  const dbx = getDb();
  const idx = dbx.conversations.findIndex((c) => c.id === conv.id);
  if (idx >= 0) dbx.conversations[idx] = conv;
  else dbx.conversations.push(conv);
  saveDb();
}

export function getConversation(id: string) {
  return getDb().conversations.find((c) => c.id === id);
}

export function appendChat(id: string, message: ChatMessage) {
  let conv = getConversation(id);
  if (!conv) {
    conv = { id, messages: [], updatedAt: new Date().toISOString() };
    getDb().conversations.push(conv);
  }
  conv.messages.push(message);
  conv.updatedAt = new Date().toISOString();
  saveDb();
  return conv;
}

export function platformStats() {
  const dbx = getDb();
  return {
    users: dbx.users.length,
    buyers: dbx.users.filter((u) => u.roles?.includes('buyer') || u.role === 'buyer').length,
    sellers: dbx.users.filter((u) => u.roles?.includes('supplier') || u.role === 'supplier').length,
    logistics: dbx.users.filter((u) => u.role === 'logistics' || u.roles?.includes('logistics')).length,
    verifiedSuppliers: dbx.organizations.filter((o) => o.type === 'supplier' && o.verification === 'verified').length,
    products: dbx.materials.length,
    rfqs: dbx.rfqs.length,
    orders: dbx.purchaseOrders.length,
    shipments: dbx.shipments.length,
    biogas: dbx.biogasRequests.length,
    revenue: dbx.payments.filter((p) => p.status === 'successful').reduce((s, p) => s + p.amount, 0),
    leads: dbx.leads.length,
  };
}

export function verifyOrganizationStore(id: string, actor: string) {
  const org = getDb().organizations.find((o) => o.id === id);
  if (!org) return;
  org.verification = 'verified';
  org.status = 'active';
  org.documents?.forEach((d) => { d.status = 'approved'; });
  getDb().materials.filter((m) => m.supplierId === id).forEach((m) => { m.supplierVerified = true; });
  audit(actor, 'Verified supplier', org.name);
  saveDb();
}

export function rejectOrganizationStore(id: string, reason: string, actor: string) {
  const org = getDb().organizations.find((o) => o.id === id);
  if (!org) return;
  org.verification = 'rejected';
  audit(actor, `Rejected verification: ${reason}`, org.name);
  saveDb();
}

export function suspendOrganizationStore(id: string, actor: string) {
  const org = getDb().organizations.find((o) => o.id === id);
  if (!org) return;
  org.verification = 'suspended';
  org.status = 'inactive';
  audit(actor, 'Suspended organization', org.name);
  saveDb();
}

export function updateContent(patch: Partial<DemoDB['content']>, actor: string) {
  Object.assign(getDb().content, patch);
  audit(actor, 'Updated platform content', 'homepage');
  saveDb();
}

export function getContent() {
  return getDb().content;
}

export { OTP_CONFIG };
export type { LeadStatus };
