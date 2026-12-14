import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, GitCompare, MessagesSquare, Check, Leaf, ShieldCheck, Trophy } from 'lucide-react';
import { fetchQuotationsForRFQ, fetchQuotation, fetchRFQ } from '@/api';
import { formatINR } from '@/utils/format';
import type { Quotation, RFQ } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, QuotationStatusBadge, VerificationBadge, SustainabilityScore, LoadingSkeleton, NotFoundState, useToast, ConfirmDialog } from '@/components/ui';

export function QuotationComparisonPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [rfq, setRFQ] = useState<RFQ | undefined>();
  const [loading, setLoading] = useState(true);
  const [awardTarget, setAwardTarget] = useState<Quotation | null>(null);
  const [awarding, setAwarding] = useState(false);

  useEffect(() => {
    (async () => {
      const quo = await fetchQuotation(id!);
      if (quo) {
        const all = await fetchQuotationsForRFQ(quo.rfqId);
        setQuotations(all);
        const r = await fetchRFQ(quo.rfqId);
        setRFQ(r);
      }
      setLoading(false);
    })();
  }, [id]);

  const handleAward = () => {
    if (!awardTarget) return;
    setAwarding(true);
    setTimeout(() => {
      setAwarding(false);
      setAwardTarget(null);
      notify('success', `Quotation ${awardTarget.id} from ${awardTarget.supplierName} accepted and awarded. Purchase order will be generated.`);
      navigate('/app/purchase-orders');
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
  if (quotations.length === 0) return <NotFoundState />;

  const rows = [
    { label: 'Total Price', key: 'total', format: (q: Quotation) => formatINR(q.total), highlight: (q: Quotation) => q.total === Math.min(...quotations.map((x) => x.total)) },
    { label: 'Unit Price', key: 'unit', format: (q: Quotation) => q.lines[0] ? formatINR(q.lines[0].unitPrice) : '—', highlight: (q: Quotation) => q.lines[0]?.unitPrice === Math.min(...quotations.map((x) => x.lines[0]?.unitPrice ?? Infinity)) },
    { label: 'Lead Time', key: 'leadTime', format: (q: Quotation) => q.leadTime, highlight: () => false },
    { label: 'Payment Terms', key: 'payment', format: (q: Quotation) => q.paymentTerms, highlight: () => false },
    { label: 'Delivery Terms', key: 'delivery', format: (q: Quotation) => q.deliveryTerms, highlight: () => false },
    { label: 'Validity', key: 'validity', format: (q: Quotation) => new Date(q.validUntil).toLocaleDateString(), highlight: () => false },
    { label: 'Sustainability', key: 'sustainability', format: (q: Quotation) => `${q.sustainabilityScore}/100`, highlight: (q: Quotation) => q.sustainabilityScore === Math.max(...quotations.map((x) => x.sustainabilityScore)) },
  ];

  return (
    <div>
      <PageHeader
        title="Quotation Comparison"
        description={rfq ? `Comparing quotations for ${rfq.title}` : 'Compare supplier quotations side-by-side.'}
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'Quotations', to: '/app/quotations' }, { label: 'Comparison' }]}
        actions={<Link to="/app/quotations"><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back to Quotations</Button></Link>}
      />

      {/* Comparison table */}
      <div className="rounded-xl border border-sage-200 bg-white shadow-soft overflow-hidden mb-6">
        <div className="border-b border-sage-200 bg-sage-50/50 px-5 py-3">
          <h2 className="text-sm font-semibold text-ink-900 flex items-center gap-2"><GitCompare className="h-4 w-4 text-forest-600" /> Side-by-Side Comparison</h2>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-sage-200">
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase text-ink-500 sticky left-0 bg-white z-10">Criteria</th>
                {quotations.map((q) => (
                  <th key={q.id} className="px-5 py-3 text-left min-w-[180px]">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-ink-900">{q.supplierName}</span>
                      {q.supplierVerified && <VerificationBadge status="verified" />}
                    </div>
                    <p className="text-xs text-ink-500 mt-0.5">{q.id}</p>
                    <div className="mt-1.5"><QuotationStatusBadge status={q.status} /></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              {rows.map((row) => (
                <tr key={row.key} className="table-row-hover">
                  <td className="px-5 py-3 text-sm font-medium text-ink-600 sticky left-0 bg-white z-10">{row.label}</td>
                  {quotations.map((q) => (
                    <td key={q.id} className="px-5 py-3 text-sm">
                      <span className={row.highlight(q) ? 'inline-flex items-center gap-1 font-semibold text-forest-700' : 'text-ink-700'}>
                        {row.highlight(q) && <Trophy className="h-3.5 w-3.5 text-forest-600" />}
                        {row.format(q)}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t-2 border-sage-200">
                <td className="px-5 py-4 sticky left-0 bg-white z-10"></td>
                {quotations.map((q) => (
                  <td key={q.id} className="px-5 py-4">
                    <div className="flex flex-col gap-2">
                      <Button size="sm" variant="outline" leftIcon={<MessagesSquare className="h-3.5 w-3.5" />} onClick={() => navigate(`/app/negotiations/${q.id}`)}>
                        Negotiate
                      </Button>
                      <Button size="sm" leftIcon={<Check className="h-3.5 w-3.5" />} onClick={() => setAwardTarget(q)}>
                        Accept & Award
                      </Button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Line items detail */}
      <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
        <div className="border-b border-sage-200 px-5 py-3">
          <h2 className="text-sm font-semibold text-ink-900">Line Item Details</h2>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-sage-200 bg-sage-50/50">
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Supplier</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Material</th>
                <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Qty</th>
                <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Unit Price</th>
                <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Subtotal</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Lead Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              {quotations.flatMap((q) => q.lines.map((line, i) => (
                <tr key={`${q.id}-${i}`} className="table-row-hover">
                  <td className="px-5 py-3 text-sm text-ink-700">{q.supplierName}</td>
                  <td className="px-5 py-3 text-sm text-ink-700">{line.materialName}</td>
                  <td className="px-5 py-3 text-sm text-ink-600 text-right tabular-nums">{line.quantity} {line.uom}</td>
                  <td className="px-5 py-3 text-sm text-ink-600 text-right tabular-nums">{formatINR(line.unitPrice)}</td>
                  <td className="px-5 py-3 text-sm text-ink-700 text-right tabular-nums">{formatINR(line.quantity * line.unitPrice)}</td>
                  <td className="px-5 py-3 text-sm text-ink-600">{line.leadTime}</td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={!!awardTarget}
        onClose={() => setAwardTarget(null)}
        onConfirm={handleAward}
        loading={awarding}
        title="Accept & Award Quotation"
        confirmLabel="Accept & Award"
        message={`Accept quotation ${awardTarget?.id} from ${awardTarget?.supplierName} at ${formatINR(awardTarget?.total ?? 0)}? A purchase order will be generated.`}
      />
    </div>
  );
}
