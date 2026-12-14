import type { Negotiation, User } from '@/types';
import { getNegotiation, sendNegotiation } from '@/data/store';

export async function fetchNegotiation(quotationId: string): Promise<Negotiation | undefined> {
  return getNegotiation(quotationId);
}

export async function sendNegotiationMessage(
  quotationId: string,
  payload: { type: Negotiation['messages'][0]['type']; content: string; offer?: Negotiation['messages'][0]['offer'] },
  user?: User
) {
  const actor = user ?? ({ id: 'u-1', name: 'User', role: 'buyer', email: '', status: 'active', createdAt: '', initials: 'U' } as User);
  return sendNegotiation(quotationId, payload, actor);
}
