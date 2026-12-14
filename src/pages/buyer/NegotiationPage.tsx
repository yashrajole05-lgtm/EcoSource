import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Send, Building2, ShieldCheck, DollarSign, Clock, CreditCard, Truck, Check, X } from 'lucide-react';
import { fetchNegotiation, sendNegotiationMessage } from '@/api';
import { formatINR } from '@/utils/format';
import { useAuth } from '@/context/AuthContext';
import type { Negotiation, NegotiationMessage } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, Input, Textarea, LoadingSkeleton, NotFoundState, useToast } from '@/components/ui';

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(hrs / 24);
  if (days > 0) return `${days}d ago`;
  if (hrs > 0) return `${hrs}h ago`;
  return `${Math.max(1, Math.floor(diff / 60000))}m ago`;
}

export function NegotiationPage() {
  const { quotationId } = useParams();
  const { user } = useAuth();
  const { notify } = useToast();
  const [negotiation, setNegotiation] = useState<Negotiation | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [offer, setOffer] = useState({ unitPrice: '', leadTime: '', paymentTerms: '', deliveryTerms: '' });
  const [showOffer, setShowOffer] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetchNegotiation(quotationId!).then((n) => {
      setNegotiation(n ?? null);
      setLoading(false);
    });
  }, [quotationId]);

  const isBuyer = user?.role === 'buyer';
  const myAuthor = isBuyer ? 'buyer' : 'supplier';

  const handleSend = async (type: NegotiationMessage['type']) => {
    if (type === 'message' && !message.trim()) return;
    if (type === 'counter-offer' && !offer.unitPrice) return;
    setSending(true);
    await sendNegotiationMessage(quotationId!, {
      type,
      content: type === 'message' ? message : `Counter offer: ₹${offer.unitPrice}/unit, lead time ${offer.leadTime || '—'}, ${offer.paymentTerms || '—'}, ${offer.deliveryTerms || '—'}`,
      offer: type === 'counter-offer' ? { unitPrice: Number(offer.unitPrice), leadTime: offer.leadTime, paymentTerms: offer.paymentTerms, deliveryTerms: offer.deliveryTerms } : undefined,
    });
    setSending(false);
    setMessage('');
    setOffer({ unitPrice: '', leadTime: '', paymentTerms: '', deliveryTerms: '' });
    setShowOffer(false);
    notify('success', type === 'counter-offer' ? 'Counter offer submitted.' : 'Message sent.');
    const updated = await fetchNegotiation(quotationId!);
    setNegotiation(updated ?? negotiation);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <LoadingSkeleton className="h-8 w-1/3" />
        <LoadingSkeleton className="h-64 w-full" />
      </div>
    );
  }
  if (!negotiation) return <NotFoundState />;

  return (
    <div>
      <PageHeader
        title="Negotiation Workspace"
        description={negotiation.rfqTitle}
        breadcrumb={[{ label: 'Dashboard', to: isBuyer ? '/app/dashboard' : '/app/supplier/dashboard' }, { label: 'Negotiation' }]}
        actions={<Link to={isBuyer ? '/app/quotations' : '/app/supplier/quotations'}><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back</Button></Link>}
      />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Supplier info */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-4">Counterparty</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50">
                <Building2 className="h-5 w-5 text-forest-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink-900">{negotiation.supplierName}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-forest-600" />
                  <span className="text-xs text-ink-500">Verified Supplier</span>
                </div>
              </div>
            </div>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-ink-500">Status</dt><dd className="font-medium text-ink-800 capitalize">{negotiation.status}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Quotation</dt><dd className="font-medium text-ink-800">{quotationId}</dd></div>
            </dl>
          </div>

          {/* Current terms */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5 mt-4">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Current Commercial Terms</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <DollarSign className="h-4 w-4 text-ink-400" />
                <span className="text-sm text-ink-600">Unit Price:</span>
                <span className="text-sm font-semibold text-ink-900 ml-auto">{formatINR(negotiation.currentTerms.unitPrice)}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-ink-400" />
                <span className="text-sm text-ink-600">Lead Time:</span>
                <span className="text-sm font-semibold text-ink-900 ml-auto">{negotiation.currentTerms.leadTime}</span>
              </div>
              <div className="flex items-center gap-3">
                <CreditCard className="h-4 w-4 text-ink-400" />
                <span className="text-sm text-ink-600">Payment:</span>
                <span className="text-sm font-semibold text-ink-900 ml-auto">{negotiation.currentTerms.paymentTerms}</span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 text-ink-400" />
                <span className="text-sm text-ink-600">Delivery:</span>
                <span className="text-sm font-semibold text-ink-900 ml-auto">{negotiation.currentTerms.deliveryTerms}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Messages */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft flex flex-col" style={{ minHeight: '500px' }}>
            <div className="border-b border-sage-200 px-5 py-3">
              <h3 className="text-sm font-semibold text-ink-900">Negotiation Timeline</h3>
            </div>
            <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-4">
              {negotiation.messages.map((msg) => {
                const isMine = msg.author === myAuthor;
                return (
                  <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] rounded-lg px-4 py-3 ${isMine ? 'bg-forest-600 text-white' : 'bg-sage-100 text-ink-800'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-semibold ${isMine ? 'text-forest-100' : 'text-ink-600'}`}>{msg.authorName}</span>
                        <span className={`text-xs ${isMine ? 'text-forest-200' : 'text-ink-400'}`}>{timeAgo(msg.timestamp)}</span>
                        {msg.type === 'counter-offer' && <span className={`text-xs px-1.5 py-0.5 rounded-full ${isMine ? 'bg-forest-500 text-white' : 'bg-teal-100 text-teal-700'}`}>Counter Offer</span>}
                        {msg.type === 'acceptance' && <span className={`text-xs px-1.5 py-0.5 rounded-full ${isMine ? 'bg-forest-400 text-white' : 'bg-forest-100 text-forest-700'}`}>Accepted</span>}
                      </div>
                      <p className={`text-sm ${isMine ? 'text-white' : 'text-ink-700'}`}>{msg.content}</p>
                      {msg.offer && (
                        <div className={`mt-2 rounded-md p-2 text-xs space-y-0.5 ${isMine ? 'bg-forest-500/30' : 'bg-white border border-sage-200'}`}>
                          {msg.offer.unitPrice && <p className={isMine ? 'text-forest-50' : 'text-ink-600'}>Unit Price: {formatINR(msg.offer.unitPrice)}</p>}
                          {msg.offer.leadTime && <p className={isMine ? 'text-forest-50' : 'text-ink-600'}>Lead Time: {msg.offer.leadTime}</p>}
                          {msg.offer.paymentTerms && <p className={isMine ? 'text-forest-50' : 'text-ink-600'}>Payment: {msg.offer.paymentTerms}</p>}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input area */}
            <div className="border-t border-sage-200 p-4">
              {showOffer ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Unit Price (₹/unit)" type="number" value={offer.unitPrice} onChange={(e) => setOffer({ ...offer, unitPrice: e.target.value })} placeholder="8600" />
                    <Input label="Lead Time" value={offer.leadTime} onChange={(e) => setOffer({ ...offer, leadTime: e.target.value })} placeholder="14 days" />
                    <Input label="Payment Terms" value={offer.paymentTerms} onChange={(e) => setOffer({ ...offer, paymentTerms: e.target.value })} placeholder="Net 30" />
                    <Input label="Delivery Terms" value={offer.deliveryTerms} onChange={(e) => setOffer({ ...offer, deliveryTerms: e.target.value })} placeholder="DAP Surat" />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" leftIcon={<Send className="h-3.5 w-3.5" />} loading={sending} onClick={() => handleSend('counter-offer')}>Submit Counter Offer</Button>
                    <Button size="sm" variant="ghost" onClick={() => setShowOffer(false)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-end gap-2">
                  <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message..." rows={1} className="flex-1 resize-none" />
                  <Button size="sm" leftIcon={<Send className="h-3.5 w-3.5" />} loading={sending} onClick={() => handleSend('message')}>Send</Button>
                  <Button size="sm" variant="outline" onClick={() => setShowOffer(true)}>Counter Offer</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
