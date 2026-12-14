import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Send, Save, FileText } from 'lucide-react';
import { fetchRFQ, createQuotation } from '@/api';
import { formatINR } from '@/utils/format';
import { useAuth } from '@/context/AuthContext';
import type { RFQ, QuotationLine } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, Input, Textarea, Select, LoadingSkeleton, NotFoundState, useToast } from '@/components/ui';

export function CreateQuotationPage() {
  const { rfqId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notify } = useToast();
  const [rfq, setRFQ] = useState<RFQ | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [lines, setLines] = useState<QuotationLine[]>([]);
  const [header, setHeader] = useState({
    validUntil: '',
    paymentTerms: 'Net 30',
    deliveryTerms: '',
    tax: 0,
    shipping: 0,
    notes: '',
  });

  useEffect(() => {
    fetchRFQ(rfqId!).then((r) => {
      setRFQ(r ?? null);
      if (r) {
        setLines(r.materials.map((m) => ({
          materialName: m.materialName,
          quantity: m.quantity,
          uom: m.uom,
          unitPrice: 0,
          leadTime: '',
          notes: '',
        })));
      }
      setLoading(false);
    });
  }, [rfqId]);

  const subtotal = lines.reduce((sum, l) => sum + l.quantity * l.unitPrice, 0);
  const taxAmount = (subtotal * header.tax) / 100;
  const grandTotal = subtotal + taxAmount + header.shipping;

  const updateLine = (i: number, field: keyof QuotationLine, value: string | number) => {
    setLines(lines.map((l, idx) => idx === i ? { ...l, [field]: value } : l));
  };

  const handleSubmit = (asDraft: boolean) => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      notify('success', asDraft ? 'Quotation saved as draft.' : 'Quotation submitted to buyer.');
      navigate('/app/supplier/quotations');
    }, 800);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <LoadingSkeleton className="h-8 w-1/3" />
        <LoadingSkeleton className="h-64 w-full" />
      </div>
    );
  }
  if (!rfq) return <NotFoundState />;

  return (
    <div>
      <PageHeader
        title="Create Quotation"
        description={`Responding to ${rfq.id}: ${rfq.title}`}
        breadcrumb={[{ label: 'Dashboard', to: '/app/supplier/dashboard' }, { label: 'RFQ Inbox', to: '/app/supplier/rfqs' }, { label: 'Create Quote' }]}
        actions={<Link to={`/app/supplier/rfqs/${rfqId}`}><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back to RFQ</Button></Link>}
      />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Line items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
            <div className="border-b border-sage-200 px-5 py-3.5">
              <h3 className="text-sm font-semibold text-ink-900">Line Items</h3>
            </div>
            <div className="p-5 space-y-4">
              {lines.map((line, i) => (
                <div key={i} className="rounded-lg border border-sage-200 p-4">
                  <p className="text-sm font-semibold text-ink-900 mb-3">{line.materialName} · {line.quantity} {line.uom}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Input label="Unit Price (₹/MT)" type="number" value={line.unitPrice || ''} onChange={(e) => updateLine(i, 'unitPrice', Number(e.target.value))} />
                    <Input label="Lead Time" value={line.leadTime} onChange={(e) => updateLine(i, 'leadTime', e.target.value)} placeholder="14 days" />
                    <Input label="Line Total (₹)" value={formatINR(line.quantity * line.unitPrice)} readOnly className="bg-sage-50" />
                  </div>
                  <Textarea label="Notes" rows={2} className="mt-3" value={line.notes} onChange={(e) => updateLine(i, 'notes', e.target.value)} placeholder="Additional specifications..." />
                </div>
              ))}
            </div>
          </div>

          {/* Header terms */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5 space-y-4">
            <h3 className="text-sm font-semibold text-ink-900">Quotation Terms</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Valid Until" type="date" value={header.validUntil} onChange={(e) => setHeader({ ...header, validUntil: e.target.value })} />
              <Select label="Payment Terms" value={header.paymentTerms} onChange={(e) => setHeader({ ...header, paymentTerms: e.target.value })} options={[{ value: 'Net 15', label: 'Net 15' }, { value: 'Net 30', label: 'Net 30' }, { value: 'Net 45', label: 'Net 45' }, { value: 'Net 60', label: 'Net 60' }]} />
              <Input label="Delivery Terms" value={header.deliveryTerms} onChange={(e) => setHeader({ ...header, deliveryTerms: e.target.value })} placeholder="DAP Surat" />
              <Input label="Tax (%)" type="number" value={header.tax || ''} onChange={(e) => setHeader({ ...header, tax: Number(e.target.value) })} />
              <Input label="Shipping (₹)" type="number" value={header.shipping || ''} onChange={(e) => setHeader({ ...header, shipping: Number(e.target.value) })} />
            </div>
            <Textarea label="Supplier Notes" rows={3} value={header.notes} onChange={(e) => setHeader({ ...header, notes: e.target.value })} placeholder="Additional information for the buyer..." />
          </div>
        </div>

        {/* Financial summary */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5 sticky top-20">
            <h3 className="text-sm font-semibold text-ink-900 mb-4 flex items-center gap-2"><FileText className="h-4 w-4 text-forest-600" /> Financial Summary</h3>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-ink-500">Subtotal</dt><dd className="text-ink-800 font-medium tabular-nums">{formatINR(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Tax ({header.tax}%)</dt><dd className="text-ink-800 font-medium tabular-nums">{formatINR(taxAmount)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Shipping</dt><dd className="text-ink-800 font-medium tabular-nums">{formatINR(header.shipping)}</dd></div>
              <div className="flex justify-between border-t border-sage-200 pt-2.5"><dt className="text-ink-700 font-semibold">Grand Total</dt><dd className="text-ink-900 font-bold text-lg tabular-nums">{formatINR(grandTotal)}</dd></div>
            </dl>
            <div className="mt-6 space-y-2">
              <Button className="w-full" leftIcon={<Send className="h-4 w-4" />} loading={submitting} onClick={() => handleSubmit(false)}>Submit Quotation</Button>
              <Button variant="outline" className="w-full" leftIcon={<Save className="h-4 w-4" />} onClick={() => handleSubmit(true)}>Save Draft</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
