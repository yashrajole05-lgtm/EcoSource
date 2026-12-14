import type { RFQ, Quotation, User } from '@/types';
import {
  listRFQs, getRFQ, createRFQ as storeCreateRFQ, listQuotations, getQuotation, quotationsForRFQ, createQuotation as storeCreateQuotation,
} from '@/data/store';

export async function fetchRFQs(): Promise<RFQ[]> {
  return listRFQs();
}

export async function fetchRFQ(id: string): Promise<RFQ | undefined> {
  return getRFQ(id);
}

export async function createRFQ(payload: Partial<RFQ>, user?: User, asDraft = false): Promise<RFQ> {
  const actor = user ?? ({ id: 'u-1', name: 'Buyer', role: 'buyer', email: '', status: 'active', createdAt: '', initials: 'B' } as User);
  return storeCreateRFQ(payload, actor, asDraft);
}

export async function fetchQuotations(): Promise<Quotation[]> {
  return listQuotations();
}

export async function fetchQuotation(id: string): Promise<Quotation | undefined> {
  return getQuotation(id);
}

export async function fetchQuotationsForRFQ(rfqId: string): Promise<Quotation[]> {
  return quotationsForRFQ(rfqId);
}

export async function createQuotation(payload: Partial<Quotation>, user?: User): Promise<Quotation> {
  const actor = user ?? ({ id: 'u-3', name: 'Seller', role: 'supplier', email: '', status: 'active', createdAt: '', initials: 'S' } as User);
  return storeCreateQuotation(payload, actor);
}
