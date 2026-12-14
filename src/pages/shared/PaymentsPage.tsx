import { useState } from 'react';
import { Link } from 'react-router-dom';
import { listPayments, markPayment } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, EmptyState, Modal, Select, Tabs, useToast } from '@/components/ui';
import { Receipt, CheckCircle2 } from 'lucide-react';
import type { Payment, PaymentStatus } from '@/types';

function downloadInvoice(p: Payment) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${p.invoiceNumber}</title></head><body style="font-family:sans-serif;padding:32px">
  <h1>EcoSource tax invoice</h1>
  <p>${p.invoiceNumber}</p>
  <p>Buyer: ${p.buyerName}</p>
  <p>Supplier: ${p.supplierName}</p>
  <p>Order: ${p.poNumber}</p>
  <p>Amount: ₹${p.amount.toLocaleString('en-IN')}</p>
  <p>GST: ₹${p.gst.toLocaleString('en-IN')}</p>
  <p>Status: ${p.status}</p>
  <p>Method: ${p.method}</p>
  <p>This is a demo receipt for evaluation. No real payment was processed.</p>
  </body></html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  a.download = `${p.invoiceNumber}.html`;
  a.click();
}

const tabs = ['all', 'pending', 'successful', 'failed', 'refunded'] as const;

export function PaymentsPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [tab, setTab] = useState<(typeof tabs)[number]>('all');
  const [rows, setRows] = useState(() => listPayments(user));
  const [payTarget, setPayTarget] = useState<Payment | null>(null);
  const [method, setMethod] = useState('NEFT');
  const visible = rows.filter((p) => tab === 'all' || p.status === tab);

  const handlePay = () => {
    if (!payTarget || !user) return;
    payTarget.method = method;
    markPayment(payTarget.id, 'successful', user.name);
    setRows(listPayments(user));
    setPayTarget(null);
    notify('success', `Payment recorded for ${payTarget.invoiceNumber}.`);
  };

  return (
    <div>
      <PageHeader title="Payments & Invoices" description="GST invoices and payment records for your organisation. Amounts are demo records in INR." breadcrumb={[{ label: 'Payments' }]} />
      <Tabs tabs={tabs.map((key) => ({ key, label: key[0].toUpperCase() + key.slice(1) }))} active={tab} onChange={(key) => setTab(key as typeof tab)} />
      <div className="mt-4 overflow-x-auto rounded-xl border border-sage-200 bg-white">
        {visible.length === 0 ? (
          <EmptyState icon={Receipt} title="No payments in this view" description="Accepted quotations create payment records with the order." />
        ) : (
          <table className="min-w-full text-sm">
            <thead className="bg-sage-50 text-left text-ink-500">
              <tr>
                <th className="px-4 py-3">Invoice</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Counterparty</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((p) => (
                <tr key={p.id} className="border-t border-sage-100">
                  <td className="px-4 py-3 font-medium">{p.invoiceNumber}</td>
                  <td className="px-4 py-3">{p.poNumber}</td>
                  <td className="px-4 py-3">{user?.role === 'supplier' ? p.buyerName : p.supplierName}</td>
                  <td className="px-4 py-3 text-ink-600">{p.method}</td>
                  <td className="px-4 py-3">{formatINR(p.amount)}<div className="text-xs text-ink-500">GST {formatINR(p.gst)}</div></td>
                  <td className="px-4 py-3">
                    <Badge variant={p.status === 'successful' ? 'green' : p.status === 'pending' ? 'amber' : p.status === 'failed' ? 'red' : 'gray'}>
                      {p.status}
                    </Badge>
                    {p.refundStatus && p.refundStatus !== 'none' && <div className="mt-1 text-xs text-ink-500">Refund {p.refundStatus}</div>}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {user?.role === 'buyer' && (p.status === 'pending' || p.status === 'failed') && (
                        <Button size="sm" leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />} onClick={() => { setMethod(p.method || 'NEFT'); setPayTarget(p); }}>
                          {p.status === 'failed' ? 'Retry Pay' : 'Pay Now'}
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => { downloadInvoice(p); setRows(listPayments(user)); }}>Download</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="mt-3 text-xs text-ink-500">Failed and refunded rows stay in history. <Link className="text-forest-700" to="/app/purchase-orders">View orders</Link></p>

      <Modal
        open={!!payTarget}
        onClose={() => setPayTarget(null)}
        title="Confirm Demo Payment"
        description={`Invoice ${payTarget?.invoiceNumber} · ${payTarget?.poNumber}`}
        size="sm"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setPayTarget(null)}>Cancel</Button>
            <Button size="sm" onClick={handlePay}>Mark as Paid</Button>
          </>
        }
      >
        {payTarget && (
          <div className="space-y-4 text-sm">
            <div className="rounded-lg bg-sage-50 p-3">
              <p className="text-ink-500">Payable amount (incl. GST)</p>
              <p className="text-xl font-bold text-ink-900">{formatINR(payTarget.amount)}</p>
              <p className="text-xs text-ink-500">GST component: {formatINR(payTarget.gst)}</p>
            </div>
            <Select
              label="Payment method"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              options={[
                { value: 'NEFT', label: 'NEFT' },
                { value: 'RTGS', label: 'RTGS' },
                { value: 'UPI', label: 'Corporate UPI' },
                { value: 'IMPS', label: 'IMPS' },
              ]}
            />
          </div>
        )}
      </Modal>
    </div>
  );
}

export type { PaymentStatus };
