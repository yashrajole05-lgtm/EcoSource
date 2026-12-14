import { useState } from 'react';
import { Flame, Plus, BookOpen } from 'lucide-react';
import { createBiogasRequest, listBiogasGuides, listBiogasRequests } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, EmptyState, Input, Modal, ProgressBar, Select, Tabs, Textarea, useToast } from '@/components/ui';

const plantTypes = [
  { value: 'Industrial CBG', label: 'Industrial CBG' },
  { value: 'Dairy / Farm Biogas', label: 'Dairy / Farm Biogas' },
  { value: 'Commercial kitchen / canteen', label: 'Commercial kitchen / canteen' },
  { value: 'Poultry / Agri-residue Digester', label: 'Poultry / Agri-residue Digester' },
];

export function BuyerBiogasPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [tab, setTab] = useState<'requests' | 'guides'>('requests');
  const [requests, setRequests] = useState(() => listBiogasRequests(user));
  const guides = listBiogasGuides();
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    customerName: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ? `${user.countryCode ?? '+91'} ${user.phone}` : '',
    companyName: user?.organizationName ?? '',
    plantType: 'Industrial CBG',
    capacity: '',
    location: user?.address ?? '',
    landInfo: '',
    requirements: '',
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const created = createBiogasRequest({
      buyerId: user.id,
      customerName: form.customerName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      companyName: form.companyName.trim(),
      plantType: form.plantType,
      capacity: form.capacity.trim(),
      location: form.location.trim(),
      landInfo: form.landInfo.trim(),
      requirements: form.requirements.trim(),
    });
    setRequests(listBiogasRequests(user));
    setOpen(false);
    setForm((f) => ({ ...f, capacity: '', landInfo: '', requirements: '' }));
    notify('success', `Biogas installation request ${created.id} submitted.`);
  };

  return (
    <div>
      <PageHeader
        title="Biogas Installation & Services"
        description="Submit biogas plant requests and track engineering approval and progress."
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'Biogas' }]}
        actions={
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setOpen(true)}>
            Request Installation
          </Button>
        }
      />

      <Tabs
        tabs={[
          { key: 'requests', label: 'My Requests', count: requests.length },
          { key: 'guides', label: 'Knowledge Guides', count: guides.length },
        ]}
        active={tab}
        onChange={(k) => setTab(k as 'requests' | 'guides')}
      />

      {tab === 'requests' ? (
        <div className="mt-5 space-y-4">
          {requests.length === 0 ? (
            <div className="rounded-xl border border-sage-200 bg-white">
              <EmptyState
                icon={Flame}
                title="No biogas requests yet"
                description="Submit an installation request for your factory, canteen, farm, or dairy."
                action={{ label: 'Request installation', onClick: () => setOpen(true) }}
              />
            </div>
          ) : (
            requests.map((r) => (
              <div key={r.id} className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-base font-semibold text-ink-900">{r.id}</span>
                      <Badge variant={r.status === 'completed' || r.status === 'approved' ? 'green' : r.status === 'rejected' ? 'red' : 'teal'}>
                        {r.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink-800">{r.plantType} · {r.capacity}</p>
                    <p className="text-xs text-ink-500 mt-0.5">{r.companyName} · {r.location}</p>
                  </div>
                  <div className="text-right text-xs text-ink-500">
                    <p>Submitted {new Date(r.createdAt).toLocaleDateString('en-IN')}</p>
                    {r.assignedTo && <p className="mt-0.5 font-medium text-forest-700">Assigned: {r.assignedTo}</p>}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-ink-500">Project progress</span>
                    <span className="font-semibold text-ink-800">{r.progress}%</span>
                  </div>
                  <ProgressBar value={r.progress} />
                </div>

                <div className="grid gap-3 text-xs text-ink-600 sm:grid-cols-2 mb-4">
                  <p><span className="font-medium text-ink-800">Land info:</span> {r.landInfo}</p>
                  <p><span className="font-medium text-ink-800">Requirements:</span> {r.requirements}</p>
                </div>

                <div className="border-t border-sage-100 pt-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-400 mb-2">Updates</p>
                  <ul className="space-y-1.5">
                    {r.updates.map((u, idx) => (
                      <li key={idx} className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="text-ink-700">{u.note} <span className="text-ink-400">({u.progress}%)</span></span>
                        <span className="text-ink-400 shrink-0">{new Date(u.at).toLocaleDateString('en-IN')}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {guides.map((g) => (
            <div key={g.id} className="overflow-hidden rounded-xl border border-sage-200 bg-white shadow-soft">
              {g.image && <img src={g.image} alt="" className="h-40 w-full object-cover" />}
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-forest-700 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" /> {g.category}
                </p>
                <h3 className="mt-1 text-base font-semibold text-ink-900">{g.title}</h3>
                <p className="mt-1 text-sm text-ink-600">{g.summary}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-500">{g.body}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Request Biogas Installation"
        description="Provide site, feedstock capacity and land details for EcoSource engineering review."
      >
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input label="Contact name" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} required />
            <Input label="Company" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} required />
            <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <Select label="Plant type" value={form.plantType} onChange={(e) => setForm({ ...form, plantType: e.target.value })} options={plantTypes} />
            <Input label="Capacity" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} placeholder="e.g. 5 TPD or 50 m³" required />
            <Input label="Site location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City, State" required className="sm:col-span-2" />
            <Input label="Land availability" value={form.landInfo} onChange={(e) => setForm({ ...form, landInfo: e.target.value })} placeholder="e.g. 0.5 acre beside ETP" required className="sm:col-span-2" />
          </div>
          <Textarea label="Requirements & feedstock" rows={3} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} placeholder="Describe feedstock type, gas end-use, and timeline..." required />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Submit Request</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
