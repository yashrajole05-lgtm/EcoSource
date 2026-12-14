import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, Clock, PackageCheck, CheckCircle2, Eye } from 'lucide-react';
import { advanceShipment, listShipments } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, EmptyState, Stat, Tabs, useToast } from '@/components/ui';
import type { ShipmentStatus } from '@/types';

const STATUS_TABS: ('all' | ShipmentStatus)[] = ['all', 'requested', 'assigned', 'picked-up', 'in-transit', 'delivered'];

export function AdminShipmentsPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [tab, setTab] = useState<'all' | ShipmentStatus>('all');
  const [rows, setRows] = useState(() => listShipments(user));

  const reload = () => setRows(listShipments(user));
  const visible = rows.filter((s) => tab === 'all' || s.status === tab);

  const handleAdvance = (id: string) => {
    if (!user) return;
    try {
      advanceShipment(id, 'Updated by Admin monitoring', user);
      reload();
      notify('success', 'Shipment status advanced.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to advance shipment.');
    }
  };

  return (
    <div>
      <PageHeader
        title="Shipment Monitoring"
        description="Monitor all logistics dispatches, partner assignments, transit milestones and proofs of delivery."
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Shipments' }]}
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Total Shipments" value={rows.length} icon={Truck} />
        <Stat label="Awaiting Partner" value={rows.filter((s) => s.status === 'requested').length} icon={Clock} />
        <Stat label="In Transit / Active" value={rows.filter((s) => ['assigned', 'picked-up', 'in-transit'].includes(s.status)).length} icon={PackageCheck} />
        <Stat label="Delivered" value={rows.filter((s) => s.status === 'delivered').length} icon={CheckCircle2} />
      </div>

      <Tabs
        tabs={STATUS_TABS.map((k) => ({
          key: k,
          label: k === 'all' ? 'All' : k.replace('-', ' '),
          count: k === 'all' ? rows.length : rows.filter((s) => s.status === k).length,
        }))}
        active={tab}
        onChange={(k) => setTab(k as typeof tab)}
      />

      <div className="mt-4 space-y-3">
        {visible.length === 0 ? (
          <div className="rounded-xl border border-sage-200 bg-white">
            <EmptyState icon={Truck} title="No shipments in this status" description="Shipments appear as suppliers accept purchase orders." />
          </div>
        ) : (
          visible.map((s) => (
            <div key={s.id} className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-semibold text-ink-900">{s.trackingNumber}</span>
                    <Badge variant={s.status === 'delivered' ? 'green' : s.status === 'requested' ? 'amber' : 'teal'}>
                      {s.status.replace('-', ' ')}
                    </Badge>
                    <span className="text-xs text-ink-500">Order {s.poNumber}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-700">
                    {s.materialType} · {s.quantity.toLocaleString('en-IN')} {s.uom} · {s.pickupLocation} → {s.destination}
                  </p>
                  <p className="mt-1 text-xs text-ink-500">
                    Buyer: {s.buyerName} · Seller: {s.sellerName} · Partner: {s.logisticsPartnerName ?? 'Unassigned'}
                  </p>
                  {s.vehicleNumber && (
                    <p className="mt-1 text-xs text-forest-800">
                      Vehicle: {s.vehicleNumber} · Driver: {s.driverName} ({s.driverPhone})
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="text-sm font-semibold text-ink-900">{formatINR(s.transportFee)}</span>
                  <div className="flex items-center gap-2">
                    {s.status !== 'delivered' && s.status !== 'cancelled' && s.status !== 'requested' && (
                      <Button size="sm" variant="outline" onClick={() => handleAdvance(s.id)}>Advance Status</Button>
                    )}
                    <Link to={`/app/shipments/${s.id}`}>
                      <Button size="sm" variant="ghost" leftIcon={<Eye className="h-3.5 w-3.5" />}>Inspect</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
