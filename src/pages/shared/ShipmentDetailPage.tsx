import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { acceptJob, advanceShipment, assignShipmentDetails, getShipment, rejectJob, submitPOD } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, Input, NotFoundState, useToast } from '@/components/ui';

const flow = ['requested', 'assigned', 'picked-up', 'in-transit', 'delivered'] as const;

export function ShipmentDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [shipment, setShipment] = useState(() => (id ? getShipment(id) : undefined));
  const [vehicleNumber, setVehicleNumber] = useState(shipment?.vehicleNumber ?? '');
  const [driverName, setDriverName] = useState(shipment?.driverName ?? '');
  const [driverPhone, setDriverPhone] = useState(shipment?.driverPhone ?? '');
  const [note, setNote] = useState('');
  const [receiverName, setReceiverName] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [photo, setPhoto] = useState('');

  if (!shipment || !user) return <NotFoundState />;

  const mine = user.role === 'logistics' && shipment.logisticsPartnerId === user.organizationId;
  const canAccept = user.role === 'logistics' && shipment.status === 'requested';
  const refresh = (next = getShipment(shipment.id)) => { if (next) setShipment({ ...next, events: [...next.events], notes: [...next.notes] }); };

  const run = (fn: () => void) => {
    try {
      fn();
      refresh();
      notify('success', 'Shipment updated.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Update failed.');
    }
  };

  return (
    <div>
      <PageHeader
        title={shipment.trackingNumber}
        description={`${shipment.pickupLocation} to ${shipment.destination}`}
        breadcrumb={[{ label: 'Shipments', to: '/app/shipments' }, { label: shipment.trackingNumber }]}
        actions={<Badge>{shipment.status}</Badge>}
      />
      <ol className="mb-6 grid gap-2 sm:grid-cols-5">
        {flow.map((step) => {
          const reached = flow.indexOf(step) <= flow.indexOf(shipment.status as typeof flow[number]);
          return <li key={step} className={`rounded-lg border px-3 py-2 text-xs font-medium capitalize ${reached ? 'border-forest-200 bg-forest-50 text-forest-800' : 'border-sage-200 bg-white text-ink-400'}`}>{step.replace('-', ' ')}</li>;
        })}
      </ol>
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 space-y-4 rounded-xl border border-sage-200 bg-white p-5">
          <p className="text-sm text-ink-700">{shipment.materialType} · {shipment.quantity.toLocaleString('en-IN')} {shipment.uom} · {shipment.estimatedWeight}</p>
          <p className="text-sm text-ink-600">Buyer {shipment.buyerName} · Seller {shipment.sellerName}</p>
          <p className="text-sm text-ink-600">Requirements: {shipment.requirements}</p>
          <p className="text-sm text-ink-600">Partner: {shipment.logisticsPartnerName ?? 'Unassigned'} · Fee ₹{shipment.transportFee.toLocaleString('en-IN')} · {shipment.paymentStatus}</p>
          {(shipment.vehicleNumber || shipment.driverName) && (
            <div className="rounded-lg border border-sage-200 bg-sage-50/70 p-3 text-sm text-ink-700">
              <p className="font-medium text-ink-900">Vehicle & Driver Assigned</p>
              <p className="mt-0.5 text-xs text-ink-600">
                Vehicle: {shipment.vehicleNumber || '—'} · Driver: {shipment.driverName || '—'} {shipment.driverPhone ? `(${shipment.driverPhone})` : ''}
              </p>
            </div>
          )}
          <h2 className="pt-2 text-sm font-semibold">Timeline</h2>
          <ul className="space-y-2">
            {shipment.events.map((event, i) => (
              <li key={`${event.at}-${i}`} className="text-sm text-ink-700">
                <span className="font-medium capitalize">{event.status.replace('-', ' ')}</span>
                <span className="text-ink-500"> · {new Date(event.at).toLocaleString('en-IN')}</span>
                {event.note && <span className="block text-ink-500">{event.note}</span>}
              </li>
            ))}
          </ul>
          {shipment.proofOfDelivery && (
            <div className="rounded-lg bg-sage-50 p-3 text-sm">
              <p className="font-medium">Proof of delivery</p>
              <p>Received by {shipment.proofOfDelivery.receiverName} on {new Date(shipment.proofOfDelivery.deliveredAt).toLocaleString('en-IN')}</p>
              {shipment.proofOfDelivery.notes && <p className="mt-1 text-ink-600">{shipment.proofOfDelivery.notes}</p>}
              {shipment.proofOfDelivery.photos[0] && <img src={shipment.proofOfDelivery.photos[0]} alt="Delivery" className="mt-2 h-40 rounded-lg object-cover" />}
            </div>
          )}
        </section>
        {user.role === 'logistics' && (
          <aside className="space-y-4 rounded-xl border border-sage-200 bg-white p-5">
            {canAccept && (
              <div className="flex gap-2">
                <Button onClick={() => run(() => acceptJob(shipment.id, user))}>Accept job</Button>
                <Button variant="outline" onClick={() => run(() => { rejectJob(shipment.id, user); navigate('/app/logistics'); })}>Decline</Button>
              </div>
            )}
            {mine && shipment.status !== 'delivered' && shipment.status !== 'requested' && (
              <>
                <Input label="Vehicle number" value={vehicleNumber} onChange={(e) => setVehicleNumber(e.target.value)} placeholder="MH12 AB 4410" />
                <Input label="Driver name" value={driverName} onChange={(e) => setDriverName(e.target.value)} />
                <Input label="Driver mobile" value={driverPhone} onChange={(e) => setDriverPhone(e.target.value)} />
                <Button variant="outline" onClick={() => run(() => assignShipmentDetails(shipment.id, { vehicleNumber, driverName, driverPhone }, user))}>Save vehicle</Button>
                <Input label="Status note" value={note} onChange={(e) => setNote(e.target.value)} />
                <Button onClick={() => run(() => advanceShipment(shipment.id, note || 'Status updated', user))}>Move to next status</Button>
              </>
            )}
            {mine && shipment.status !== 'requested' && !shipment.proofOfDelivery && (
              <div className="space-y-2 border-t border-sage-100 pt-4">
                <p className="text-sm font-medium">Proof of delivery</p>
                <Input label="Receiver name" value={receiverName} onChange={(e) => setReceiverName(e.target.value)} />
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} /> Receiver confirmed</label>
                <input type="file" accept="image/*" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => setPhoto(String(reader.result));
                  reader.readAsDataURL(file);
                }} />
                <Button disabled={!receiverName || !confirmed} onClick={() => run(() => submitPOD(shipment.id, {
                  photos: photo ? [photo] : [],
                  documents: [],
                  receiverName,
                  receiverConfirmation: confirmed,
                  deliveredAt: new Date().toISOString(),
                  notes: note,
                }, user))}>Submit proof</Button>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
