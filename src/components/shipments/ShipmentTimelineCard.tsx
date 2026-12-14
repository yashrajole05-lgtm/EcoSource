import { Link } from 'react-router-dom';
import { Truck, CheckCircle2, ArrowRight } from 'lucide-react';
import type { Shipment } from '@/types';
import { Badge } from '@/components/ui';

const STEPS = ['requested', 'assigned', 'picked-up', 'in-transit', 'delivered'] as const;

export function ShipmentTimelineCard({ shipment }: { shipment: Shipment }) {
  const currentIdx = STEPS.indexOf(shipment.status as (typeof STEPS)[number]);

  return (
    <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-forest-600" />
          <h3 className="text-sm font-semibold text-ink-900">Shipment {shipment.trackingNumber}</h3>
          <Badge variant={shipment.status === 'delivered' ? 'green' : shipment.status === 'requested' ? 'amber' : 'teal'}>
            {shipment.status.replace('-', ' ')}
          </Badge>
        </div>
        <Link to={`/app/shipments/${shipment.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-800">
          Open full tracking <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <ol className="mb-4 grid gap-2 sm:grid-cols-5">
        {STEPS.map((step, idx) => {
          const reached = currentIdx >= idx;
          return (
            <li
              key={step}
              className={`rounded-lg border px-2.5 py-2 text-xs font-medium capitalize flex items-center gap-1.5 ${
                reached ? 'border-forest-200 bg-forest-50 text-forest-800' : 'border-sage-200 bg-sage-50/40 text-ink-400'
              }`}
            >
              <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${reached ? 'text-forest-600' : 'text-ink-300'}`} />
              <span>{step.replace('-', ' ')}</span>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-2 text-xs text-ink-600 sm:grid-cols-2 mb-3">
        <p><span className="text-ink-400">Route:</span> {shipment.pickupLocation} → {shipment.destination}</p>
        <p><span className="text-ink-400">Partner:</span> {shipment.logisticsPartnerName ?? 'Awaiting assignment'}</p>
        {shipment.vehicleNumber && (
          <p><span className="text-ink-400">Vehicle:</span> {shipment.vehicleNumber}</p>
        )}
        {shipment.driverName && (
          <p><span className="text-ink-400">Driver:</span> {shipment.driverName} {shipment.driverPhone ? `(${shipment.driverPhone})` : ''}</p>
        )}
      </div>

      <ul className="space-y-1.5 border-t border-sage-100 pt-3">
        {shipment.events.map((ev, i) => (
          <li key={`${ev.at}-${i}`} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
            <span className="font-medium capitalize text-ink-800">
              {ev.status.replace('-', ' ')}
              {ev.note ? <span className="font-normal text-ink-500"> — {ev.note}</span> : null}
            </span>
            <span className="text-ink-400">{new Date(ev.at).toLocaleString('en-IN')}</span>
          </li>
        ))}
      </ul>

      {shipment.proofOfDelivery && (
        <div className="mt-3 rounded-lg border border-forest-200 bg-forest-50/60 p-3 text-xs text-forest-900">
          <p className="font-semibold">Proof of delivery confirmed by {shipment.proofOfDelivery.receiverName}</p>
          <p className="text-forest-800">Delivered on {new Date(shipment.proofOfDelivery.deliveredAt).toLocaleString('en-IN')}</p>
          {shipment.proofOfDelivery.notes && <p className="mt-1 text-forest-800">{shipment.proofOfDelivery.notes}</p>}
        </div>
      )}
    </div>
  );
}
