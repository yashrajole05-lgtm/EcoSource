import type { PurchaseOrder } from '@/types';
import { listPurchaseOrders, getPurchaseOrder, dispatchBatchStore, acceptPOStore, rejectPOStore } from '@/data/store';

export async function fetchPurchaseOrders(): Promise<PurchaseOrder[]> {
  return listPurchaseOrders();
}

export async function fetchPurchaseOrder(id: string): Promise<PurchaseOrder | undefined> {
  return getPurchaseOrder(id);
}

export async function dispatchBatch(poId: string, payload: { quantity: number; trackingNumber?: string }) {
  return dispatchBatchStore(poId, payload, 'Seller');
}

export async function acceptPO(poId: string) {
  return acceptPOStore(poId, 'Seller');
}

export async function rejectPO(poId: string, reason: string) {
  return rejectPOStore(poId, reason, 'Seller');
}
