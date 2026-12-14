import { MarketplaceView } from '@/components/marketplace/MarketplaceView';

export function PublicMaterialsPage() {
  return <MarketplaceView detailBase="/materials" supplierBase="/suppliers" publicMode />;
}
