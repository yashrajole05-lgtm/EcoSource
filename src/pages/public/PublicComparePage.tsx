import { ComparePage } from '@/pages/shared/ComparePage';

export function PublicComparePage() {
  return (
    <div className="bg-white">
      <section className="bg-blueprint-iso py-12 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2B57F]">
            Specification Matrix
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">Compare material specifications</h1>
          <p className="mt-2 text-sm text-forest-100/90">Side-by-side price, MOQ, stock, moisture, calorific value and ash content.</p>
        </div>
      </section>
      <section className="sec-tint py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <ComparePage detailBase="/materials" />
        </div>
      </section>
    </div>
  );
}
