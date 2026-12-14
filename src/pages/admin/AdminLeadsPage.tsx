import { useState } from 'react';
import { UserCheck, Mail, Phone } from 'lucide-react';
import { listLeads, updateLead } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, EmptyState, Input, Modal, Select, Tabs, useToast } from '@/components/ui';
import type { Lead, LeadStatus } from '@/types';

const STATUSES: LeadStatus[] = ['new', 'contacted', 'qualified', 'converted', 'closed'];

const statusVariant: Record<LeadStatus, 'blue' | 'amber' | 'teal' | 'green' | 'gray'> = {
  new: 'blue',
  contacted: 'amber',
  qualified: 'teal',
  converted: 'green',
  closed: 'gray',
};

export function AdminLeadsPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [leads, setLeads] = useState(() => listLeads());
  const [tab, setTab] = useState<'all' | LeadStatus>('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [editing, setEditing] = useState<Lead | null>(null);
  const [status, setStatus] = useState<LeadStatus>('new');
  const [assignedTo, setAssignedTo] = useState('');
  const [followUpAt, setFollowUpAt] = useState('');

  const reload = () => setLeads(listLeads());

  const filtered = leads.filter(
    (l) => (tab === 'all' || l.status === tab) && (typeFilter === 'all' || l.type === typeFilter)
  );

  const openManage = (lead: Lead) => {
    setEditing(lead);
    setStatus(lead.status);
    setAssignedTo(lead.assignedTo ?? user?.name ?? 'Admin User');
    setFollowUpAt(lead.followUpAt ? lead.followUpAt.slice(0, 10) : '');
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateLead(
      editing.id,
      {
        status,
        assignedTo: assignedTo.trim() || undefined,
        followUpAt: followUpAt ? new Date(followUpAt).toISOString() : undefined,
      },
      user?.name ?? 'Admin User'
    );
    reload();
    setEditing(null);
    notify('success', `Lead ${editing.id} updated.`);
  };

  return (
    <div>
      <PageHeader
        title="Leads & Inquiries"
        description="Manage buyer, supplier and logistics leads captured from EcoBot and Contact forms."
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Leads' }]}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Tabs
          tabs={[
            { key: 'all', label: 'All', count: leads.length },
            ...STATUSES.map((s) => ({
              key: s,
              label: s[0].toUpperCase() + s.slice(1),
              count: leads.filter((l) => l.status === s).length,
            })),
          ]}
          active={tab}
          onChange={(k) => setTab(k as typeof tab)}
        />
        <div className="w-44">
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All types' },
              { value: 'buyer', label: 'Buyer leads' },
              { value: 'supplier', label: 'Supplier leads' },
              { value: 'logistics', label: 'Logistics leads' },
            ]}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-sage-200 bg-white">
          <EmptyState icon={UserCheck} title="No leads in this view" description="Leads created via EcoBot or Contact page appear here." />
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lead) => (
            <div key={lead.id} className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-ink-900">{lead.id}</span>
                    <Badge variant={statusVariant[lead.status]}>{lead.status}</Badge>
                    <Badge variant="neutral">{lead.type}</Badge>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-ink-900">
                    {lead.companyName} <span className="font-normal text-ink-500">· {lead.name}</span>
                  </h3>
                  <div className="mt-1 flex flex-wrap gap-4 text-xs text-ink-500">
                    <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> {lead.email}</span>
                    <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> {lead.mobile}</span>
                  </div>
                  <p className="mt-2 text-sm text-ink-700">{lead.conversationSummary}</p>
                  {Object.keys(lead.details).length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {Object.entries(lead.details).map(([k, v]) => (
                        <span key={k} className="rounded-md bg-sage-50 px-2 py-1 text-xs text-ink-600">
                          <span className="font-medium capitalize">{k}:</span> {v}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="text-xs text-ink-400">{new Date(lead.createdAt).toLocaleDateString('en-IN')}</span>
                  {lead.assignedTo && <span className="text-xs text-ink-600">Owner: {lead.assignedTo}</span>}
                  {lead.followUpAt && <span className="text-xs text-forest-700">Follow up: {new Date(lead.followUpAt).toLocaleDateString('en-IN')}</span>}
                  <Button size="sm" variant="outline" onClick={() => openManage(lead)}>Update Status</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={`Manage ${editing?.id ?? ''}`}
        description={`${editing?.companyName ?? ''} · ${editing?.name ?? ''}`}
        size="sm"
      >
        <form onSubmit={save} className="space-y-4">
          <Select
            label="Lead status"
            value={status}
            onChange={(e) => setStatus(e.target.value as LeadStatus)}
            options={STATUSES.map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1) }))}
          />
          <Input label="Assigned coordinator" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} />
          <Input label="Follow-up date" type="date" value={followUpAt} onChange={(e) => setFollowUpAt(e.target.value)} />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button type="submit">Save Lead</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
