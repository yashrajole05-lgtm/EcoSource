import { useEffect, useState } from 'react';
import { ScrollText, Search } from 'lucide-react';
import { fetchAuditEvents } from '@/api';
import type { AuditEvent } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, LoadingSkeleton, Input, EmptyState } from '@/components/ui';

export function AdminAuditPage() {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchAuditEvents().then((items) => {
      setEvents(items);
      setLoading(false);
    });
  }, []);

  const filtered = events.filter((event) => `${event.actor} ${event.action} ${event.target}`.toLowerCase().includes(search.toLowerCase()));
  const columns = [
    { key: 'timestamp', header: 'Timestamp', sortable: true, sortValue: (event: AuditEvent) => event.timestamp, render: (event: AuditEvent) => <span className="text-ink-600">{new Date(event.timestamp).toLocaleString()}</span> },
    { key: 'actor', header: 'Actor', render: (event: AuditEvent) => <span className="font-medium text-ink-900">{event.actor}</span> },
    { key: 'action', header: 'Action', render: (event: AuditEvent) => <span className="text-ink-700">{event.action}</span> },
    { key: 'target', header: 'Target', render: (event: AuditEvent) => <span className="text-ink-600">{event.target}</span> },
    { key: 'ip', header: 'IP Address', render: (event: AuditEvent) => <span className="text-ink-500 font-mono text-xs">{event.ip ?? '—'}</span> },
  ];

  return (
    <div>
      <PageHeader title="Audit Logs" description="Review security-sensitive actions and platform events." breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Audit Logs' }]} />
      <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
        <div className="border-b border-sage-200 px-5 py-4"><div className="max-w-sm"><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search audit events" leftIcon={<Search className="h-4 w-4" />} /></div></div>
        {loading ? <div className="p-5 space-y-3">{Array.from({ length: 5 }).map((_, i) => <LoadingSkeleton key={i} className="h-10 w-full" />)}</div> : filtered.length === 0 ? <EmptyState icon={ScrollText} title="No audit events found" description="Platform security events will appear here when available." /> : <DataTable columns={columns} data={filtered} rowKey={(event) => event.id} />}
      </div>
    </div>
  );
}
