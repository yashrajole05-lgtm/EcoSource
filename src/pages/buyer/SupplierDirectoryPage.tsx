import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin } from 'lucide-react';
import { fetchSuppliers } from '@/api';
import type { Organization } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { VerificationBadge, Button, LoadingSkeleton, EmptyState, SearchInput } from '@/components/ui';

export function SupplierDirectoryPage() {
  const [suppliers, setSuppliers] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchSuppliers().then((s) => {
      setSuppliers(s);
      setLoading(false);
    });
  }, []);

  const filtered = suppliers.filter((s) =>
    !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.location.toLowerCase().includes(search.toLowerCase()) || s.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Verified Supplier Network"
        description="Browse verified renewable material suppliers with certification records and operating facilities."
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'Suppliers' }]}
      />

      <div className="mb-5">
        <SearchInput placeholder="Search suppliers by name, location, or industry..." className="max-w-xl" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-sage-200 bg-white p-5">
              <LoadingSkeleton className="h-5 w-1/2 mb-3" />
              <LoadingSkeleton className="h-4 w-1/3 mb-2" />
              <LoadingSkeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-sage-200 bg-white">
          <EmptyState icon={Building2} title="No suppliers found" description="Try adjusting your search." />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((s) => (
            <div key={s.id} className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft hover:shadow-card hover:border-forest-200 transition-all">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50">
                    <Building2 className="h-5 w-5 text-forest-600" />
                  </div>
                  <div>
                    <Link to={`/app/suppliers/${s.id}`} className="text-base font-semibold text-ink-900 hover:text-forest-700">{s.name}</Link>
                    <p className="text-sm text-ink-500 flex items-center gap-1 mt-0.5"><MapPin className="h-3.5 w-3.5" /> {s.location}</p>
                  </div>
                </div>
                <VerificationBadge status={s.verification} />
              </div>
              <p className="text-sm text-ink-500 line-clamp-2">{s.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-ink-500">{s.materialsCount} materials</span>
                  {s.certifications?.slice(0, 2).map((c) => (
                    <span key={c.id} className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-xs text-teal-700">{c.name}</span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Link to={`/app/suppliers/${s.id}`}><Button variant="outline" size="sm">View Supplier</Button></Link>
                  <Link to="/app/marketplace"><Button size="sm">View Materials</Button></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
