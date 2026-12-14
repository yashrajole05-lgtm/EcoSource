import { ArrowUpRight, ArrowDownRight, type LucideIcon } from 'lucide-react';

interface StatProps {
  label: string;
  value: string | number | null;
  hint?: string;
  icon?: LucideIcon;
  trend?: { value: number; label?: string };
  loading?: boolean;
}

export function Stat({ label, value, hint, icon: Icon, trend, loading }: StatProps) {
  if (loading || value === null) {
    return (
      <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
        <div className="skeleton h-4 w-24 mb-3" />
        <div className="skeleton h-7 w-16 mb-2" />
        <div className="skeleton h-3 w-20" />
      </div>
    );
  }
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-sage-200 bg-white p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-forest-300 hover:shadow-card">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-forest-600 via-teal-500 to-[#E77817] opacity-70 transition-opacity group-hover:opacity-100" />
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</p>
        {Icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-50 text-forest-700 transition-colors group-hover:bg-forest-700 group-hover:text-white">
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <p className="mt-3 font-display text-2xl font-semibold tabular-nums text-ink-900">{value}</p>
      <div className="mt-2 flex items-center gap-1.5">
        {trend && (
          <span className={`inline-flex items-center text-xs font-medium ${trend.value >= 0 ? 'text-forest-600' : 'text-red-600'}`}>
            {trend.value >= 0 ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {Math.abs(trend.value)}%
            {trend.label && <span className="text-ink-400 font-normal ml-1">{trend.label}</span>}
          </span>
        )}
        {!trend && hint && <p className="text-xs text-ink-500">{hint}</p>}
      </div>
    </div>
  );
}
