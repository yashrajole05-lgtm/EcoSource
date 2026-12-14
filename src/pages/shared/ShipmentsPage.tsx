import { useState } from 'react';
import { Link } from 'react-router-dom';
import { listShipments } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, EmptyState } from '@/components/ui';
import { Truck } from 'lucide-react';

export function ShipmentsPage({ title = 'Shipments' }: { title?: string }) {
  const { user } = useAuth();
  const [rows] = useState(() => listShipments(user));

  return (
    <div>
      <PageHeader title={title} description="Pickup, transit and delivery progress shared with the buyer, seller and logistics partner on the job." breadcrumb={[{ label: title }]} />
      {rows.length === 0 ? (
        <div className="rounded-xl border border-sage-200 bg-white"><EmptyState icon={Truck} title="No shipments yet" description="A shipment is created when a seller accepts a purchase order." /></div>
      ) : (
        <div className="space-y-3">
          {rows.map((s) => (
            <Link key={s.id} to={`/app/shipments/${s.id}`} className="block rounded-xl border border-sage-200 bg-white p-4 shadow-soft hover:border-forest-200">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-ink-900">{s.trackingNumber}</p>
                  <p className="text-sm text-ink-600">{s.materialType} · {s.quantity.toLocaleString('en-IN')} {s.uom} · {s.estimatedWeight}</p>
                  <p className="mt-1 text-sm text-ink-500">{s.pickupLocation} → {s.destination}</p>
                </div>
                <Badge>{s.status}</Badge>
              </div>
              <p className="mt-2 text-xs text-ink-500">Deadline {new Date(s.deadline).toLocaleDateString('en-IN')} · {s.logisticsPartnerName ?? 'Awaiting a logistics partner'}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
