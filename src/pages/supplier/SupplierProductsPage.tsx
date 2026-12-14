import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Plus, Pencil, Eye, EyeOff } from 'lucide-react';
import { listSupplierMaterials, setMaterialStatus } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import { PageHeader } from '@/components/layout/PageHeader';
import { AvailabilityBadge, Badge, Button, EmptyState, SearchInput, useToast } from '@/components/ui';

export function SupplierProductsPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [search, setSearch] = useState('');
  const [items, setItems] = useState(() => listSupplierMaterials(user?.organizationId ?? ''));

  const reload = () => setItems(listSupplierMaterials(user?.organizationId ?? ''));

  const filtered = items.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase()) ||
      m.location.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: string, current?: string) => {
    const next = current === 'active' ? 'inactive' : 'active';
    setMaterialStatus(id, next, user?.name ?? 'Supplier');
    reload();
    notify('success', `Listing marked ${next}.`);
  };

  return (
    <div>
      <PageHeader
        title="My Products"
        description="Manage your material listings, stock, pricing, images and technical specifications."
        breadcrumb={[{ label: 'Dashboard', to: '/app/supplier/dashboard' }, { label: 'Products' }]}
        actions={
          <Link to="/app/supplier/products/new">
            <Button leftIcon={<Plus className="h-4 w-4" />}>Add Product</Button>
          </Link>
        }
      />

      <div className="mb-5 max-w-md">
        <SearchInput placeholder="Search your products..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-sage-200 bg-white">
          <EmptyState
            icon={Package}
            title="No products listed"
            description="Create a product listing with pricing, stock, specifications and images."
          />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <div key={m.id} className="flex flex-col overflow-hidden rounded-xl border border-sage-200 bg-white shadow-soft">
              {m.images?.[0] ? (
                <img src={m.images[0]} alt={m.name} className="h-40 w-full object-cover" />
              ) : (
                <div className="flex h-40 w-full items-center justify-center bg-sage-100 text-xs text-ink-400">
                  No image uploaded
                </div>
              )}
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-2xs font-semibold uppercase tracking-wide text-forest-700">{m.category || 'Uncategorized'}</span>
                  <Badge variant={m.listingStatus === 'active' ? 'green' : m.listingStatus === 'draft' ? 'amber' : 'gray'}>
                    {m.listingStatus ?? 'active'}
                  </Badge>
                </div>
                <h3 className="mt-1 text-base font-semibold text-ink-900">{m.name}</h3>
                <p className="mt-1 text-xs text-ink-500">{m.location || 'Location not specified'}</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink-900">{formatINR(m.price)}/{m.uom}</span>
                  <AvailabilityBadge availability={m.availability} />
                </div>
                <p className="mt-1 text-xs text-ink-500">Stock: {m.availableStock.toLocaleString('en-IN')} {m.uom} · MOQ: {m.moq} {m.uom}</p>

                <div className="mt-4 flex gap-2 border-t border-sage-100 pt-3">
                  <Link to={`/app/supplier/products/${m.id}/edit`} className="flex-1">
                    <Button size="sm" variant="outline" className="w-full" leftIcon={<Pencil className="h-3.5 w-3.5" />}>Edit</Button>
                  </Link>
                  <Button
                    size="sm"
                    variant="ghost"
                    leftIcon={m.listingStatus === 'active' ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    onClick={() => toggleStatus(m.id, m.listingStatus)}
                  >
                    {m.listingStatus === 'active' ? 'Pause' : 'Activate'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
