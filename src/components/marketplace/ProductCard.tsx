import { Link } from 'react-router-dom';
import { MapPin, Star, ShieldCheck, GitCompare, Package, ArrowUpRight } from 'lucide-react';
import type { Material } from '@/types';
import { formatINR } from '@/utils/format';
import { AvailabilityBadge, Button } from '@/components/ui';

interface Props {
  material: Material;
  detailTo: string;
  supplierTo?: string;
  quoteTo?: string;
  onCompare?: () => void;
  compared?: boolean;
  list?: boolean;
}

export function ProductCard({ material, detailTo, supplierTo, quoteTo, onCompare, compared, list }: Props) {
  const img = material.images?.[0];

  if (list) {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-soft transition-all duration-200 hover:border-forest-300 hover:shadow-card sm:flex-row">
        <Link to={detailTo} className="relative h-44 w-full shrink-0 overflow-hidden bg-sage-100 sm:h-auto sm:w-56">
          {img ? (
            <img src={img} alt={material.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-ink-400">
              <Package className="h-8 w-8" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute bottom-2.5 left-3 rounded-md bg-black/55 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            {material.category}
          </span>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <Link to={detailTo} className="text-base font-bold text-ink-900 group-hover:text-forest-700 transition-colors">
                {material.name}
              </Link>
              <AvailabilityBadge availability={material.availability} />
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-500">
              {supplierTo ? (
                <Link to={supplierTo} className="inline-flex items-center gap-1 font-medium text-ink-700 hover:text-forest-700">
                  {material.supplierName}
                  {material.supplierVerified && <ShieldCheck className="h-3.5 w-3.5 text-forest-600" />}
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 font-medium text-ink-700">
                  {material.supplierName}
                  {material.supplierVerified && <ShieldCheck className="h-3.5 w-3.5 text-forest-600" />}
                </span>
              )}
              <span>·</span>
              <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {material.location}</span>
              {material.rating ? (
                <>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-medium text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {material.rating} ({material.reviewCount ?? 0})
                  </span>
                </>
              ) : null}
            </div>

            <div className="mt-3 flex flex-wrap gap-2 text-xs text-ink-600">
              {material.grade && <span className="rounded-md bg-sage-50 px-2 py-1">Grade: <b className="text-ink-900">{material.grade}</b></span>}
              {material.calorificValue && <span className="rounded-md bg-sage-50 px-2 py-1">GCV: <b className="text-ink-900">{material.calorificValue}</b></span>}
              {material.moisture && <span className="rounded-md bg-sage-50 px-2 py-1">Moisture: <b className="text-ink-900">{material.moisture}</b></span>}
              {material.leadTime && <span className="rounded-md bg-sage-50 px-2 py-1">Lead: <b className="text-ink-900">{material.leadTime}</b></span>}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-sage-100 pt-3">
            <div>
              <p className="font-display text-xl font-semibold text-ink-900 tabular-nums">
                {formatINR(material.price)}<span className="font-sans text-xs font-normal text-ink-400"> / {material.uom}</span>
              </p>
              <p className="text-xs text-ink-500">
                MOQ {material.moq} {material.uom} · {material.availableStock.toLocaleString('en-IN')} {material.uom} ready
              </p>
            </div>
            <div className="flex items-center gap-2">
              {onCompare && (
                <Button size="sm" variant={compared ? 'secondary' : 'outline'} onClick={onCompare} leftIcon={<GitCompare className="h-3.5 w-3.5" />}>
                  {compared ? 'Added' : 'Compare'}
                </Button>
              )}
              <Link to={detailTo}><Button size="sm" variant="outline">View Specs</Button></Link>
              {quoteTo && (
                <Link to={quoteTo}>
                  <Button size="sm" className="bg-[#E77817] text-white hover:bg-[#cf6710]">Request Quote</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-forest-300 hover:shadow-lift">
      <Link to={detailTo} className="relative block h-48 overflow-hidden bg-sage-100">
        {img ? (
          <img
            src={img}
            alt={material.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-400">
            <Package className="h-9 w-9" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="absolute left-3.5 right-3.5 top-3 flex items-center justify-between gap-2">
          <span className="rounded-md bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            {material.category}
          </span>
          {material.supplierVerified && (
            <span className="inline-flex items-center gap-1 rounded-md bg-forest-700/90 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
              <ShieldCheck className="h-3 w-3 text-[#F2B57F]" /> Verified
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
          <span className="inline-flex items-center gap-1 text-xs text-white/90">
            <MapPin className="h-3 w-3 text-[#F2B57F]" /> {material.location}
          </span>
          {material.rating ? (
            <span className="inline-flex items-center gap-1 rounded bg-black/50 px-1.5 py-0.5 text-[11px] font-semibold">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {material.rating}
            </span>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link to={detailTo} className="line-clamp-2 text-base font-bold text-ink-900 group-hover:text-forest-700 transition-colors">
          {material.name}
        </Link>
        <div className="mt-1 text-xs text-ink-500">
          {supplierTo ? (
            <Link to={supplierTo} className="hover:text-forest-700 hover:underline">{material.supplierName}</Link>
          ) : (
            <span>{material.supplierName}</span>
          )}
        </div>

        {/* Institutional Spec Mini-Grid */}
        <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-sage-200 bg-sage-200 text-xs">
          <div className="bg-sage-50/70 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-ink-400">Price / {material.uom}</p>
            <p className="mt-0.5 font-semibold tabular-nums text-ink-900">{formatINR(material.price)}</p>
          </div>
          <div className="bg-sage-50/70 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-ink-400">MOQ / Stock</p>
            <p className="mt-0.5 font-semibold tabular-nums text-ink-900">
              {material.moq} / {material.availableStock.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-white px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-ink-400">Grade</p>
            <p className="mt-0.5 truncate font-medium text-ink-800">{material.grade || 'Standard'}</p>
          </div>
          <div className="bg-white px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-ink-400">Calorific / Moist.</p>
            <p className="mt-0.5 truncate font-medium text-ink-800">{material.calorificValue || material.moisture || material.leadTime || '—'}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 pt-1">
          <Link to={detailTo} className="flex-1">
            <Button size="sm" variant="outline" className="w-full" rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}>
              Specs
            </Button>
          </Link>
          {quoteTo && (
            <Link to={quoteTo} className="flex-1">
              <Button size="sm" className="w-full bg-[#E77817] text-white hover:bg-[#cf6710]">
                Quote
              </Button>
            </Link>
          )}
          {onCompare && (
            <Button
              size="sm"
              variant={compared ? 'secondary' : 'ghost'}
              onClick={onCompare}
              aria-label="Compare"
              title={compared ? 'Remove from comparison' : 'Add to comparison'}
            >
              <GitCompare className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
