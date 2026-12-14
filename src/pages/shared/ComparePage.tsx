import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMaterial } from '@/data/store';
import { getCompare, toggleCompare } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import { EmptyState } from '@/components/ui';
import { GitCompare } from 'lucide-react';

export function ComparePage({ detailBase }: { detailBase: string }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const key = user?.id ?? 'guest';
  const [ids, setIds] = useState(() => getCompare(key));
  const materials = useMemo(() => ids.map((id) => getMaterial(id)).filter((m): m is NonNullable<typeof m> => Boolean(m)), [ids]);

  const remove = (id: string) => setIds(toggleCompare(key, id));

  if (!materials.length) {
    return (
      <div className="rounded-xl border border-sage-200 bg-white">
        <EmptyState icon={GitCompare} title="Nothing to compare" description="Add up to four materials from the marketplace." action={{ label: 'Back to marketplace', onClick: () => navigate(detailBase.includes('/app') ? '/app/marketplace' : '/materials') }} />
      </div>
    );
  }

  const rows: { label: string; value: (m: typeof materials[number]) => string }[] = [
    { label: 'Category', value: (m) => m.category },
    { label: 'Price', value: (m) => `${formatINR(m.price)} / ${m.uom}` },
    { label: 'Stock', value: (m) => `${m.availableStock.toLocaleString('en-IN')} ${m.uom}` },
    { label: 'MOQ', value: (m) => `${m.moq} ${m.uom}` },
    { label: 'Supplier', value: (m) => `${m.supplierName}${m.supplierVerified ? ' · Verified' : ''}` },
    { label: 'Location', value: (m) => m.location },
    { label: 'Moisture', value: (m) => m.moisture || '—' },
    { label: 'Calorific value', value: (m) => m.calorificValue || '—' },
    { label: 'Ash content', value: (m) => m.ashContent || '—' },
    { label: 'Composition', value: (m) => m.composition || '—' },
  ];

  return (
    <div className="overflow-x-auto rounded-xl border border-sage-200 bg-white shadow-soft">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-sage-200">
            <th className="p-4 text-left text-ink-500">Specification</th>
            {materials.map((m) => (
              <th key={m.id} className="p-4 text-left min-w-[180px]">
                <Link to={`${detailBase}/${m.id}`} className="font-semibold text-ink-900 hover:text-forest-700">{m.name}</Link>
                <button className="mt-2 block text-xs text-ink-500" onClick={() => remove(m.id)}>Remove</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-sage-100">
              <td className="p-4 font-medium text-ink-600">{row.label}</td>
              {materials.map((m) => <td key={m.id} className="p-4 text-ink-800">{row.value(m)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
