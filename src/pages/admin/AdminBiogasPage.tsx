import { useState } from 'react';
import { Flame, Plus } from 'lucide-react';
import { listBiogasGuides, listBiogasRequests, saveBiogasGuide, updateBiogasRequest } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, EmptyState, Input, Modal, ProgressBar, Select, Tabs, Textarea, useToast } from '@/components/ui';
import type { BiogasRequest, BiogasRequestStatus } from '@/types';

const STATUSES: BiogasRequestStatus[] = ['submitted', 'under-review', 'approved', 'in-progress', 'completed', 'rejected'];

export function AdminBiogasPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [tab, setTab] = useState<'requests' | 'guides'>('requests');
  const [statusFilter, setStatusFilter] = useState<'all' | BiogasRequestStatus>('all');
  const [requests, setRequests] = useState(() => listBiogasRequests(user));
  const [guides, setGuides] = useState(() => listBiogasGuides(true));

  const [selected, setSelected] = useState<BiogasRequest | null>(null);
  const [status, setStatus] = useState<BiogasRequestStatus>('under-review');
  const [progress, setProgress] = useState('25');
  const [assignedTo, setAssignedTo] = useState('');
  const [note, setNote] = useState('');

  const [guideOpen, setGuideOpen] = useState(false);
  const [guideForm, setGuideForm] = useState({ id: '', title: '', category: 'Introduction', summary: '', body: '', published: true });

  const visibleRequests = requests.filter((r) => statusFilter === 'all' || r.status === statusFilter);

  const openUpdate = (r: BiogasRequest) => {
    setSelected(r);
    setStatus(r.status);
    setProgress(String(r.progress));
    setAssignedTo(r.assignedTo ?? 'Kiran Desai, EcoSource Projects');
    setNote('');
  };

  const saveRequestUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const nextProgress = Math.max(0, Math.min(100, Number(progress) || 0));
    updateBiogasRequest(
      selected.id,
      { status, progress: nextProgress, assignedTo: assignedTo.trim() || undefined },
      note.trim() || `Status updated to ${status}`,
      user?.name ?? 'Admin User'
    );
    setRequests(listBiogasRequests(user));
    setSelected(null);
    notify('success', `Biogas request ${selected.id} updated.`);
  };

  const submitGuide = (e: React.FormEvent) => {
    e.preventDefault();
    saveBiogasGuide(
      {
        id: guideForm.id || undefined,
        title: guideForm.title.trim(),
        category: guideForm.category.trim(),
        summary: guideForm.summary.trim(),
        body: guideForm.body.trim(),
        published: guideForm.published,
      },
      user?.name ?? 'Admin User'
    );
    setGuides(listBiogasGuides(true));
    setGuideOpen(false);
    notify('success', 'Biogas guide saved.');
  };

  return (
    <div>
      <PageHeader
        title="Biogas Approvals & Guides"
        description="Review installation requests, update project progress, and manage educational guides."
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Biogas' }]}
        actions={
          tab === 'guides' ? (
            <Button
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => {
                setGuideForm({ id: '', title: '', category: 'Introduction', summary: '', body: '', published: true });
                setGuideOpen(true);
              }}
            >
              Add Guide
            </Button>
          ) : undefined
        }
      />

      <Tabs
        tabs={[
          { key: 'requests', label: 'Installation Requests', count: requests.length },
          { key: 'guides', label: 'Educational Guides', count: guides.length },
        ]}
        active={tab}
        onChange={(k) => setTab(k as 'requests' | 'guides')}
      />

      {tab === 'requests' ? (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {(['all', ...STATUSES] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                  statusFilter === s ? 'bg-forest-700 text-white' : 'bg-white border border-sage-200 text-ink-600 hover:bg-sage-50'
                }`}
              >
                {s.replace('-', ' ')}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-4">
            {visibleRequests.length === 0 ? (
              <div className="rounded-xl border border-sage-200 bg-white">
                <EmptyState icon={Flame} title="No requests in this status" description="Buyer biogas requests appear here for review." />
              </div>
            ) : (
              visibleRequests.map((r) => (
                <div key={r.id} className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-semibold text-ink-900">{r.id}</span>
                        <Badge variant={r.status === 'approved' || r.status === 'completed' ? 'green' : r.status === 'rejected' ? 'red' : 'teal'}>
                          {r.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm font-medium text-ink-800">{r.companyName} · {r.plantType} ({r.capacity})</p>
                      <p className="text-xs text-ink-500 mt-0.5">{r.customerName} ({r.email}, {r.phone}) · {r.location}</p>
                      <p className="mt-2 text-xs text-ink-600"><span className="font-medium">Land:</span> {r.landInfo}</p>
                      <p className="mt-1 text-xs text-ink-600"><span className="font-medium">Requirements:</span> {r.requirements}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Button size="sm" onClick={() => openUpdate(r)}>Review / Update</Button>
                      {r.assignedTo && <span className="text-xs text-ink-500">Assigned: {r.assignedTo}</span>}
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-ink-500">Progress</span>
                      <span className="font-medium">{r.progress}%</span>
                    </div>
                    <ProgressBar value={r.progress} size="sm" />
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {guides.map((g) => (
            <div key={g.id} className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase text-forest-700">{g.category}</span>
                  <Badge variant={g.published ? 'green' : 'gray'}>{g.published ? 'Published' : 'Draft'}</Badge>
                </div>
                <h3 className="mt-1 text-base font-semibold text-ink-900">{g.title}</h3>
                <p className="mt-1 text-sm text-ink-600">{g.summary}</p>
              </div>
              <div className="mt-4 flex justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setGuideForm({ id: g.id, title: g.title, category: g.category, summary: g.summary, body: g.body, published: g.published });
                    setGuideOpen(true);
                  }}
                >
                  Edit Guide
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={`Update ${selected?.id ?? ''}`}
        description={selected?.companyName}
        size="sm"
      >
        <form onSubmit={saveRequestUpdate} className="space-y-4">
          <Select
            label="Approval & project status"
            value={status}
            onChange={(e) => {
              const next = e.target.value as BiogasRequestStatus;
              setStatus(next);
              if (next === 'approved' && Number(progress) < 15) setProgress('15');
              if (next === 'completed') setProgress('100');
            }}
            options={STATUSES.map((s) => ({ value: s, label: s.replace('-', ' ') }))}
          />
          <Input label="Progress (%)" type="number" min="0" max="100" value={progress} onChange={(e) => setProgress(e.target.value)} />
          <Input label="Assigned engineer / lead" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} />
          <Textarea label="Progress update note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Site survey approved, civil work started" required />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
            <Button type="submit">Save Update</Button>
          </div>
        </form>
      </Modal>

      <Modal open={guideOpen} onClose={() => setGuideOpen(false)} title={guideForm.id ? 'Edit Guide' : 'New Biogas Guide'}>
        <form onSubmit={submitGuide} className="space-y-4">
          <Input label="Title" value={guideForm.title} onChange={(e) => setGuideForm({ ...guideForm, title: e.target.value })} required />
          <Input label="Category" value={guideForm.category} onChange={(e) => setGuideForm({ ...guideForm, category: e.target.value })} required />
          <Input label="Summary" value={guideForm.summary} onChange={(e) => setGuideForm({ ...guideForm, summary: e.target.value })} required />
          <Textarea label="Body" rows={4} value={guideForm.body} onChange={(e) => setGuideForm({ ...guideForm, body: e.target.value })} required />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={guideForm.published} onChange={(e) => setGuideForm({ ...guideForm, published: e.target.checked })} />
            Published on public /biogas page
          </label>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setGuideOpen(false)}>Cancel</Button>
            <Button type="submit">Save Guide</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
