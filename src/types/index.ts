// ===== Ecosource shared domain types =====

export type UserRole = 'buyer' | 'supplier' | 'admin' | 'logistics';

export type VerificationStatus = 'verified' | 'pending' | 'rejected' | 'suspended' | 'unverified';

export interface Organization {
  id: string;
  name: string;
  type: 'buyer' | 'supplier' | 'logistics';
  location: string;
  country: string;
  industry: string;
  verification: VerificationStatus;
  materialsCount: number;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  logo?: string;
  description?: string;
  certifications?: Certification[];
  facilities?: Facility[];
  yearsActive?: number;
  documents?: BusinessDocument[];
  address?: string;
  contactEmail?: string;
  contactPhone?: string;
  image?: string;
  rating?: number;
}

export interface BusinessDocument {
  id: string;
  name: string;
  type: string;
  status: 'submitted' | 'approved' | 'rejected';
  uploadedAt: string;
}

export interface Facility {
  id: string;
  name: string;
  location: string;
  capacity?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  status: 'valid' | 'expired' | 'pending';
  issuedAt?: string;
  expiresAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roles?: UserRole[];
  organizationId?: string;
  organizationName?: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  avatarColor?: string;
  initials: string;
  phone?: string;
  countryCode?: string;
  emailVerified?: boolean;
  mobileVerified?: boolean;
  businessType?: string;
  address?: string;
  onboardingComplete?: boolean;
}

export interface StoredUser extends User {
  password: string;
}

export interface MaterialQuery {
  search?: string;
  category?: string;
  pricingType?: string;
  availability?: string;
  certification?: string;
  renewableSource?: string;
  supplierVerified?: string;
  sort?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
}

export type MaterialCategory =
  | 'Biomass'
  | 'Bagasse'
  | 'Wood Pellets'
  | 'Agricultural Residues'
  | 'Biofuels'
  | 'Recycled Materials'
  | 'Organic Materials'
  | 'Industrial Renewable Inputs'
  | 'Biomass Briquettes'
  | 'Biomass Pellets'
  | 'Agricultural Residue'
  | 'Wood Chips'
  | 'Biomass Raw Materials'
  | 'Organic Waste'
  | 'Biogas-Related Materials'
  | string;

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  active: boolean;
}

export interface Material {
  id: string;
  name: string;
  category: MaterialCategory;
  supplierId: string;
  supplierName: string;
  supplierVerified: boolean;
  location: string;
  price: number;
  uom: string;
  moq: number;
  availableStock: number;
  grade: string;
  certifications: string[];
  renewableSource: string;
  sustainabilityScore: number;
  pricingType: 'contract' | 'spot';
  availability: 'in-stock' | 'limited' | 'backorder';
  leadTime: string;
  composition?: string;
  moisture?: string;
  density?: string;
  packaging?: string;
  description?: string;
  images?: string[];
  rating?: number;
  reviewCount?: number;
  featured?: boolean;
  trending?: boolean;
  createdAt?: string;
  calorificValue?: string;
  ashContent?: string;
  deliveryAvailable?: boolean;
  listingStatus?: 'active' | 'inactive' | 'draft';
}

export type RFQStatus = 'draft' | 'open' | 'responses-received' | 'awarded' | 'cancelled' | 'closed';
export type QuotationStatus = 'submitted' | 'under-review' | 'negotiating' | 'accepted' | 'rejected' | 'withdrawn';
export type POStatus = 'draft' | 'issued' | 'supplier-accepted' | 'supplier-rejected' | 'cancelled' | 'fulfilled';
export type FulfillmentStatus = 'pending' | 'dispatched' | 'in-transit' | 'delivered' | 'confirmed';

export interface RFQLineItem {
  id: string;
  materialId: string;
  materialName: string;
  quantity: number;
  uom: string;
  targetUnitPrice?: number;
  description?: string;
}

export interface RFQ {
  id: string;
  title: string;
  description?: string;
  status: RFQStatus;
  materials: RFQLineItem[];
  invitedSuppliers: string[];
  invitedSupplierNames: string[];
  deadline: string;
  targetDeliveryDate?: string;
  deliveryLocation?: string;
  paymentTerms?: string;
  packagingRequirements?: string;
  qualityRequirements?: string;
  responseCount: number;
  createdAt: string;
  createdBy: string;
  buyerId?: string;
  buyerOrgId?: string;
  buyerName?: string;
}

export interface QuotationLine {
  materialName: string;
  quantity: number;
  uom: string;
  unitPrice: number;
  leadTime: string;
  notes?: string;
}

export interface Quotation {
  id: string;
  rfqId: string;
  rfqTitle: string;
  supplierId: string;
  supplierName: string;
  supplierVerified: boolean;
  lines: QuotationLine[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  leadTime: string;
  paymentTerms: string;
  deliveryTerms: string;
  validUntil: string;
  sustainabilityScore: number;
  status: QuotationStatus;
  receivedAt: string;
  notes?: string;
}

export interface PurchaseOrderLine {
  materialName: string;
  quantity: number;
  uom: string;
  unitPrice: number;
  total: number;
}

export interface FulfillmentBatch {
  id: string;
  batchNumber: string;
  quantity: number;
  trackingNumber?: string;
  status: FulfillmentStatus;
  dispatchedAt?: string;
  deliveredAt?: string;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  rfqId: string;
  supplierId: string;
  supplierName: string;
  buyerName: string;
  buyerId?: string;
  buyerOrgId?: string;
  lines: PurchaseOrderLine[];
  value: number;
  issueDate: string;
  deliveryDate: string;
  status: POStatus;
  fulfillmentPercent: number;
  batches: FulfillmentBatch[];
  paymentTerms?: string;
  deliveryLocation?: string;
  quotationId?: string;
  timeline?: { label: string; at: string; note?: string }[];
}

export interface NegotiationMessage {
  id: string;
  author: 'buyer' | 'supplier';
  authorName: string;
  type: 'message' | 'counter-offer' | 'acceptance' | 'rejection';
  content: string;
  offer?: {
    unitPrice?: number;
    quantity?: number;
    leadTime?: string;
    paymentTerms?: string;
    deliveryTerms?: string;
  };
  timestamp: string;
}

export interface Negotiation {
  id: string;
  quotationId: string;
  rfqTitle: string;
  supplierName: string;
  status: 'active' | 'accepted' | 'rejected' | 'expired';
  messages: NegotiationMessage[];
  currentTerms: {
    unitPrice: number;
    quantity: number;
    leadTime: string;
    paymentTerms: string;
    deliveryTerms: string;
  };
  updatedAt: string;
}

export interface ActivityEvent {
  id: string;
  type: string;
  label: string;
  description: string;
  timestamp: string;
  actor?: string;
}

export interface AttentionItem {
  id: string;
  kind: string;
  title: string;
  description: string;
  link: string;
  priority: 'high' | 'medium' | 'low';
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  ip?: string;
}

export type PaymentStatus = 'pending' | 'successful' | 'failed' | 'refunded';

export interface Payment {
  id: string;
  orderId: string;
  poNumber: string;
  buyerId: string;
  buyerName: string;
  supplierName: string;
  amount: number;
  gst: number;
  status: PaymentStatus;
  method: string;
  invoiceNumber: string;
  createdAt: string;
  paidAt?: string;
  refundStatus?: 'none' | 'requested' | 'processed';
}

export type ShipmentStatus = 'requested' | 'assigned' | 'picked-up' | 'in-transit' | 'delivered' | 'cancelled';

export interface ShipmentEvent {
  status: ShipmentStatus;
  at: string;
  note?: string;
}

export interface ProofOfDelivery {
  photos: string[];
  documents: string[];
  receiverName: string;
  receiverConfirmation: boolean;
  deliveredAt: string;
  notes?: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  orderId: string;
  poNumber: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  logisticsPartnerId?: string;
  logisticsPartnerName?: string;
  pickupLocation: string;
  destination: string;
  materialType: string;
  quantity: number;
  uom: string;
  estimatedWeight: string;
  deadline: string;
  requirements: string;
  status: ShipmentStatus;
  vehicleNumber?: string;
  driverName?: string;
  driverPhone?: string;
  notes: string[];
  events: ShipmentEvent[];
  proofOfDelivery?: ProofOfDelivery;
  transportFee: number;
  paymentStatus: 'pending' | 'paid';
  createdAt: string;
}

export interface Review {
  id: string;
  materialId: string;
  materialName: string;
  buyerId: string;
  buyerName: string;
  supplierId: string;
  rating: number;
  comment: string;
  createdAt: string;
  status: 'published' | 'hidden' | 'flagged';
}

export interface BiogasGuide {
  id: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  image: string;
  published: boolean;
}

export type BiogasRequestStatus = 'submitted' | 'under-review' | 'approved' | 'rejected' | 'in-progress' | 'completed';

export interface BiogasRequest {
  id: string;
  buyerId: string;
  customerName: string;
  email: string;
  phone: string;
  companyName: string;
  plantType: string;
  capacity: string;
  location: string;
  landInfo: string;
  requirements: string;
  status: BiogasRequestStatus;
  progress: number;
  assignedTo?: string;
  updates: { at: string; note: string; progress: number }[];
  createdAt: string;
}

export type LeadType = 'buyer' | 'supplier' | 'logistics';
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'closed';

export interface Lead {
  id: string;
  type: LeadType;
  status: LeadStatus;
  name: string;
  email: string;
  mobile: string;
  companyName: string;
  details: Record<string, string>;
  conversationSummary: string;
  consent: boolean;
  assignedTo?: string;
  followUpAt?: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  links?: { label: string; to: string }[];
  timestamp: string;
}

export interface ChatConversation {
  id: string;
  userId?: string;
  messages: ChatMessage[];
  leadDraft?: Partial<Lead> & { step?: string; intent?: LeadType };
  updatedAt: string;
}

export interface OtpSession {
  id: string;
  email: string;
  phone: string;
  emailOtp: string;
  mobileOtp: string;
  emailVerified: boolean;
  mobileVerified: boolean;
  expiresAt: number;
  resendCount: number;
  lastSentAt: number;
  payload: Record<string, unknown>;
}

export interface PlatformContent {
  heroHeadline: string;
  heroSubhead: string;
  supportEmail: string;
  supportPhone: string;
}

export type SortDirection = 'asc' | 'desc';

export interface TableColumn<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  className?: string;
  width?: string;
}
