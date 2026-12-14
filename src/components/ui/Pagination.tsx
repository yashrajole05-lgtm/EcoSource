import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageSize, total, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="flex items-center justify-between gap-4 border-t border-sage-200 px-4 py-3">
      <p className="text-xs text-ink-500">
        {total === 0 ? 'No results' : <>Showing <span className="font-medium text-ink-700">{from}-{to}</span> of <span className="font-medium text-ink-700">{total}</span></>}
      </p>
      <div className="flex items-center gap-1.5">
        <button
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-sage-200 text-ink-600 transition-colors hover:bg-sage-50 disabled:opacity-40 disabled:cursor-not-allowed focus-ring"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="px-2 text-xs font-medium text-ink-600 tabular-nums">{page} / {totalPages}</span>
        <button
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-sage-200 text-ink-600 transition-colors hover:bg-sage-50 disabled:opacity-40 disabled:cursor-not-allowed focus-ring"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
