import { CheckCircle2, Clock, XCircle, AlertTriangle, ShieldCheck, Ban, Leaf } from 'lucide-react';
import type { VerificationStatus, QuotationStatus, RFQStatus, POStatus } from '@/types';

const badgeBase = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'green' | 'teal' | 'amber' | 'red' | 'blue' | 'gray';
  className?: string;
  icon?: React.ReactNode;
}

export function Badge({ children, variant = 'neutral', className = '', icon }: BadgeProps) {
  const variants: Record<string, string> = {
    neutral: 'bg-sage-100 text-ink-600',
    green: 'bg-forest-50 text-forest-700',
    teal: 'bg-teal-50 text-teal-700',
    amber: 'bg-amber-50 text-amber-700',
    red: 'bg-red-50 text-red-600',
    blue: 'bg-sky-50 text-sky-700',
    gray: 'bg-gray-100 text-gray-600',
  };
  return <span className={`${badgeBase} ${variants[variant]} ${className}`}>{icon}{children}</span>;
}

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const map: Record<VerificationStatus, { label: string; variant: BadgeProps['variant']; icon: React.ReactNode }> = {
    verified: { label: 'Verified', variant: 'green', icon: <ShieldCheck className="h-3 w-3" /> },
    pending: { label: 'Pending', variant: 'amber', icon: <Clock className="h-3 w-3" /> },
    rejected: { label: 'Rejected', variant: 'red', icon: <XCircle className="h-3 w-3" /> },
    suspended: { label: 'Suspended', variant: 'red', icon: <Ban className="h-3 w-3" /> },
    unverified: { label: 'Unverified', variant: 'gray', icon: <ShieldCheck className="h-3 w-3" /> },
  };
  const s = map[status];
  return <Badge variant={s.variant} icon={s.icon}>{s.label}</Badge>;
}

export function RFQStatusBadge({ status }: { status: RFQStatus }) {
  const map: Record<RFQStatus, { label: string; variant: BadgeProps['variant'] }> = {
    draft: { label: 'Draft', variant: 'gray' },
    open: { label: 'Open', variant: 'blue' },
    'responses-received': { label: 'Responses Received', variant: 'teal' },
    awarded: { label: 'Awarded', variant: 'green' },
    cancelled: { label: 'Cancelled', variant: 'red' },
    closed: { label: 'Closed', variant: 'gray' },
  };
  const s = map[status];
  return <Badge variant={s.variant}>{s.label}</Badge>;
}

export function QuotationStatusBadge({ status }: { status: QuotationStatus }) {
  const map: Record<QuotationStatus, { label: string; variant: BadgeProps['variant'] }> = {
    submitted: { label: 'Submitted', variant: 'blue' },
    'under-review': { label: 'Under Review', variant: 'amber' },
    negotiating: { label: 'Negotiating', variant: 'teal' },
    accepted: { label: 'Accepted', variant: 'green' },
    rejected: { label: 'Rejected', variant: 'red' },
    withdrawn: { label: 'Withdrawn', variant: 'gray' },
  };
  const s = map[status];
  return <Badge variant={s.variant}>{s.label}</Badge>;
}

export function POStatusBadge({ status }: { status: POStatus }) {
  const map: Record<POStatus, { label: string; variant: BadgeProps['variant'] }> = {
    draft: { label: 'Draft', variant: 'gray' },
    issued: { label: 'Issued', variant: 'blue' },
    'supplier-accepted': { label: 'Accepted by Supplier', variant: 'teal' },
    'supplier-rejected': { label: 'Rejected by Supplier', variant: 'red' },
    cancelled: { label: 'Cancelled', variant: 'red' },
    fulfilled: { label: 'Fulfilled', variant: 'green' },
  };
  const s = map[status];
  return <Badge variant={s.variant}>{s.label}</Badge>;
}

export function AvailabilityBadge({ availability }: { availability: string }) {
  const map: Record<string, { label: string; variant: BadgeProps['variant'] }> = {
    'in-stock': { label: 'In Stock', variant: 'green' },
    limited: { label: 'Limited', variant: 'amber' },
    backorder: { label: 'Backorder', variant: 'gray' },
  };
  const s = map[availability] ?? { label: availability, variant: 'neutral' as const };
  return <Badge variant={s.variant}>{s.label}</Badge>;
}

export function CertificationBadge({ name }: { name: string }) {
  return <Badge variant="teal" icon={<Leaf className="h-3 w-3" />}>{name}</Badge>;
}

export function SustainabilityScore({ score }: { score: number }) {
  const variant = score >= 90 ? 'green' : score >= 80 ? 'teal' : 'amber';
  return <Badge variant={variant} icon={<Leaf className="h-3 w-3" />}>{score}</Badge>;
}

export function ToastIcon({ type }: { type: 'success' | 'error' | 'info' }) {
  if (type === 'success') return <CheckCircle2 className="h-4 w-4 text-forest-600" />;
  if (type === 'error') return <XCircle className="h-4 w-4 text-red-600" />;
  return <AlertTriangle className="h-4 w-4 text-teal-600" />;
}
