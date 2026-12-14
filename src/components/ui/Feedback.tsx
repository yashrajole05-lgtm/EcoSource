export function LoadingSkeleton({ className = '', count = 1 }: { className?: string; count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`skeleton h-4 w-full ${className}`} />
      ))}
    </>
  );
}

export function TableSkeleton({ rows = 6, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="overflow-hidden">
      <div className="bg-sage-50/60 border-b border-sage-200 px-4 py-3">
        <div className="flex gap-4">
          {Array.from({ length: cols }).map((_, i) => (
            <div key={i} className="skeleton h-3 flex-1" />
          ))}
        </div>
      </div>
      <div className="divide-y divide-sage-100">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="px-4 py-3.5">
            <div className="flex gap-4">
              {Array.from({ length: cols }).map((_, c) => (
                <div key={c} className="skeleton h-4 flex-1" style={{ animationDelay: `${r * 60}ms` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
      <div className="skeleton h-4 w-24 mb-3" />
      <div className="skeleton h-8 w-16 mb-2" />
      <div className="skeleton h-3 w-20" />
    </div>
  );
}
