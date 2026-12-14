import { PageHeader } from '@/components/layout/PageHeader';
import { ComparePage } from '@/pages/shared/ComparePage';

export function BuyerComparePage() {
  return (
    <div>
      <PageHeader
        title="Compare Materials"
        description="Side-by-side comparison of price, MOQ, stock, moisture, calorific value and ash content."
        breadcrumb={[{ label: 'Marketplace', to: '/app/marketplace' }, { label: 'Compare' }]}
      />
      <ComparePage detailBase="/app/marketplace/materials" />
    </div>
  );
}
