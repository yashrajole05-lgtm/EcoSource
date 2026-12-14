import {
  FileText, Send, FileCheck2, MessagesSquare, CheckCheck, ShoppingBag, Truck, ShieldCheck, UserPlus, Check,
  type LucideIcon,
} from 'lucide-react';
import type { ActivityEvent } from '@/types';

const iconMap: Record<ActivityEvent['type'], LucideIcon> = {
  'rfq-created': FileText,
  'supplier-invited': Send,
  'quotation-received': FileCheck2,
  'negotiation-started': MessagesSquare,
  'quotation-accepted': CheckCheck,
  'po-issued': ShoppingBag,
  'fulfillment-dispatched': Truck,
  'verification-approved': ShieldCheck,
  'user-joined': UserPlus,
  'po-accepted': Check,
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(hrs / 24);
  if (days > 0) return `${days}d ago`;
  if (hrs > 0) return `${hrs}h ago`;
  const mins = Math.floor(diff / 60000);
  return `${Math.max(1, mins)}m ago`;
}

export function Timeline({ events }: { events: ActivityEvent[] }) {
  return (
    <div className="flow-root">
      <ul className="relative">
        {events.map((e, i) => {
          const Icon = iconMap[e.type] ?? FileText;
          const isLast = i === events.length - 1;
          return (
            <li key={e.id} className="relative pb-6 last:pb-0">
              {!isLast && (
                <span className="absolute left-4 top-8 -bottom-1 w-px bg-sage-200" aria-hidden />
              )}
              <div className="relative flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-50 ring-4 ring-white">
                  <Icon className="h-4 w-4 text-forest-600" />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm font-medium text-ink-800">{e.label}</p>
                  <p className="text-sm text-ink-500 mt-0.5">{e.description}</p>
                  <p className="text-xs text-ink-400 mt-1">{e.actor ? `${e.actor} · ` : ''}{timeAgo(e.timestamp)}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
