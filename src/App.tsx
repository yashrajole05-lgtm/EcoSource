import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/components/ui';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';

// Public
import { PublicLayout } from '@/pages/public/PublicLayout';
import { LandingPage } from '@/pages/public/LandingPage';
import { AboutPage } from '@/pages/public/AboutPage';
import { HowItWorksPage } from '@/pages/public/HowItWorksPage';
import { PublicMaterialsPage } from '@/pages/public/PublicMaterialsPage';
import { PublicMaterialDetailPage } from '@/pages/public/PublicMaterialDetailPage';
import { PublicSuppliersPage } from '@/pages/public/PublicSuppliersPage';
import { PublicSupplierDetailPage } from '@/pages/public/PublicSupplierDetailPage';
import { BiogasPage } from '@/pages/public/BiogasPage';
import { PublicComparePage } from '@/pages/public/PublicComparePage';
import { SustainabilityPage } from '@/pages/public/SustainabilityPage';
import { ContactPage } from '@/pages/public/ContactPage';

// Auth
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage';

// Buyer
import { BuyerDashboard } from '@/pages/buyer/BuyerDashboard';
import { MarketplacePage } from '@/pages/buyer/MarketplacePage';
import { MaterialDetailPage } from '@/pages/buyer/MaterialDetailPage';
import { SupplierDirectoryPage } from '@/pages/buyer/SupplierDirectoryPage';
import { SupplierProfilePage } from '@/pages/buyer/SupplierProfilePage';
import { RFQListPage } from '@/pages/buyer/RFQListPage';
import { RFQWizardPage } from '@/pages/buyer/RFQWizardPage';
import { QuotationsPage } from '@/pages/buyer/QuotationsPage';
import { QuotationComparisonPage } from '@/pages/buyer/QuotationComparisonPage';
import { NegotiationPage } from '@/pages/buyer/NegotiationPage';
import { PurchaseOrdersPage } from '@/pages/buyer/PurchaseOrdersPage';
import { PurchaseOrderDetailPage } from '@/pages/buyer/PurchaseOrderDetailPage';
import { BuyerBiogasPage } from '@/pages/buyer/BuyerBiogasPage';
import { BuyerComparePage } from '@/pages/buyer/BuyerComparePage';

// Supplier
import { SupplierDashboard } from '@/pages/supplier/SupplierDashboard';
import { SupplierRFQListPage } from '@/pages/supplier/SupplierRFQListPage';
import { SupplierRFQDetailPage } from '@/pages/supplier/SupplierRFQDetailPage';
import { CreateQuotationPage } from '@/pages/supplier/CreateQuotationPage';
import { SupplierQuotationsPage } from '@/pages/supplier/SupplierQuotationsPage';
import { SupplierOrdersPage } from '@/pages/supplier/SupplierOrdersPage';
import { SupplierFulfillmentPage } from '@/pages/supplier/SupplierFulfillmentPage';
import { SupplierProductsPage } from '@/pages/supplier/SupplierProductsPage';
import { SupplierProductFormPage } from '@/pages/supplier/SupplierProductFormPage';

// Logistics & Shared
import { LogisticsDashboard } from '@/pages/logistics/LogisticsDashboard';
import { LogisticsJobsPage } from '@/pages/logistics/LogisticsJobsPage';
import { ShipmentsPage } from '@/pages/shared/ShipmentsPage';
import { ShipmentDetailPage } from '@/pages/shared/ShipmentDetailPage';
import { PaymentsPage } from '@/pages/shared/PaymentsPage';
import { OnboardingPage } from '@/pages/shared/OnboardingPage';
import { SettingsPage } from '@/pages/shared/SettingsPage';

// Admin
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { AdminMarketplacePage } from '@/pages/admin/AdminMarketplacePage';
import { AdminCategoriesPage } from '@/pages/admin/AdminCategoriesPage';
import { AdminOrganizationsPage } from '@/pages/admin/AdminOrganizationsPage';
import { AdminOrganizationDetailPage } from '@/pages/admin/AdminOrganizationDetailPage';
import { AdminUsersPage } from '@/pages/admin/AdminUsersPage';
import { AdminUserDetailPage } from '@/pages/admin/AdminUserDetailPage';
import { AdminVerificationPage } from '@/pages/admin/AdminVerificationPage';
import { AdminVerificationDetailPage } from '@/pages/admin/AdminVerificationDetailPage';
import { AdminLeadsPage } from '@/pages/admin/AdminLeadsPage';
import { AdminBiogasPage } from '@/pages/admin/AdminBiogasPage';
import { AdminShipmentsPage } from '@/pages/admin/AdminShipmentsPage';
import { AdminAuditPage } from '@/pages/admin/AdminAuditPage';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public website */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/materials" element={<PublicMaterialsPage />} />
              <Route path="/materials/:id" element={<PublicMaterialDetailPage />} />
              <Route path="/suppliers" element={<PublicSuppliersPage />} />
              <Route path="/suppliers/:id" element={<PublicSupplierDetailPage />} />
              <Route path="/biogas" element={<BiogasPage />} />
              <Route path="/compare" element={<PublicComparePage />} />
              <Route path="/sustainability" element={<SustainabilityPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Auth */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            {/* App - protected */}
            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              {/* Buyer */}
              <Route index element={<Navigate to="/app/dashboard" replace />} />
              <Route path="dashboard" element={<ProtectedRoute allow={['buyer', 'admin']}><BuyerDashboard /></ProtectedRoute>} />
              <Route path="marketplace" element={<ProtectedRoute allow={['buyer', 'admin']}><MarketplacePage /></ProtectedRoute>} />
              <Route path="marketplace/materials/:id" element={<ProtectedRoute allow={['buyer', 'admin']}><MaterialDetailPage /></ProtectedRoute>} />
              <Route path="suppliers" element={<ProtectedRoute allow={['buyer', 'admin']}><SupplierDirectoryPage /></ProtectedRoute>} />
              <Route path="suppliers/:id" element={<ProtectedRoute allow={['buyer', 'admin']}><SupplierProfilePage /></ProtectedRoute>} />
              <Route path="rfqs" element={<ProtectedRoute allow={['buyer']}><RFQListPage /></ProtectedRoute>} />
              <Route path="rfqs/new" element={<ProtectedRoute allow={['buyer']}><RFQWizardPage /></ProtectedRoute>} />
              <Route path="quotations" element={<ProtectedRoute allow={['buyer']}><QuotationsPage /></ProtectedRoute>} />
              <Route path="quotations/:id" element={<ProtectedRoute allow={['buyer']}><QuotationComparisonPage /></ProtectedRoute>} />
              <Route path="negotiations/:quotationId" element={<ProtectedRoute allow={['buyer', 'supplier']}><NegotiationPage /></ProtectedRoute>} />
              <Route path="purchase-orders" element={<ProtectedRoute allow={['buyer']}><PurchaseOrdersPage /></ProtectedRoute>} />
              <Route path="purchase-orders/:id" element={<ProtectedRoute allow={['buyer']}><PurchaseOrderDetailPage /></ProtectedRoute>} />
              <Route path="biogas" element={<ProtectedRoute allow={['buyer', 'admin']}><BuyerBiogasPage /></ProtectedRoute>} />
              <Route path="compare" element={<ProtectedRoute allow={['buyer', 'admin']}><BuyerComparePage /></ProtectedRoute>} />

              {/* Shared */}
              <Route path="onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
              <Route path="settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
              <Route path="payments" element={<ProtectedRoute allow={['buyer', 'supplier', 'admin']}><PaymentsPage /></ProtectedRoute>} />
              <Route path="shipments" element={<ProtectedRoute allow={['buyer', 'supplier', 'logistics', 'admin']}><ShipmentsPage /></ProtectedRoute>} />
              <Route path="shipments/:id" element={<ProtectedRoute allow={['buyer', 'supplier', 'logistics', 'admin']}><ShipmentDetailPage /></ProtectedRoute>} />

              {/* Logistics */}
              <Route path="logistics" element={<ProtectedRoute allow={['logistics', 'admin']}><LogisticsDashboard /></ProtectedRoute>} />
              <Route path="logistics/jobs" element={<ProtectedRoute allow={['logistics', 'admin']}><LogisticsJobsPage /></ProtectedRoute>} />

              {/* Supplier */}
              <Route path="supplier/dashboard" element={<ProtectedRoute allow={['supplier', 'admin']}><SupplierDashboard /></ProtectedRoute>} />
              <Route path="supplier/products" element={<ProtectedRoute allow={['supplier', 'admin']}><SupplierProductsPage /></ProtectedRoute>} />
              <Route path="supplier/products/new" element={<ProtectedRoute allow={['supplier', 'admin']}><SupplierProductFormPage /></ProtectedRoute>} />
              <Route path="supplier/products/:id/edit" element={<ProtectedRoute allow={['supplier', 'admin']}><SupplierProductFormPage /></ProtectedRoute>} />
              <Route path="supplier/rfqs" element={<ProtectedRoute allow={['supplier']}><SupplierRFQListPage /></ProtectedRoute>} />
              <Route path="supplier/rfqs/:id" element={<ProtectedRoute allow={['supplier']}><SupplierRFQDetailPage /></ProtectedRoute>} />
              <Route path="supplier/rfqs/:rfqId/quote" element={<ProtectedRoute allow={['supplier']}><CreateQuotationPage /></ProtectedRoute>} />
              <Route path="supplier/quotations" element={<ProtectedRoute allow={['supplier']}><SupplierQuotationsPage /></ProtectedRoute>} />
              <Route path="supplier/orders" element={<ProtectedRoute allow={['supplier']}><SupplierOrdersPage /></ProtectedRoute>} />
              <Route path="supplier/fulfillment" element={<ProtectedRoute allow={['supplier']}><SupplierFulfillmentPage /></ProtectedRoute>} />

              {/* Admin */}
              <Route path="admin/dashboard" element={<ProtectedRoute allow={['admin']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="admin/marketplace" element={<ProtectedRoute allow={['admin']}><AdminMarketplacePage /></ProtectedRoute>} />
              <Route path="admin/categories" element={<ProtectedRoute allow={['admin']}><AdminCategoriesPage /></ProtectedRoute>} />
              <Route path="admin/organizations" element={<ProtectedRoute allow={['admin']}><AdminOrganizationsPage /></ProtectedRoute>} />
              <Route path="admin/organizations/:id" element={<ProtectedRoute allow={['admin']}><AdminOrganizationDetailPage /></ProtectedRoute>} />
              <Route path="admin/users" element={<ProtectedRoute allow={['admin']}><AdminUsersPage /></ProtectedRoute>} />
              <Route path="admin/users/:id" element={<ProtectedRoute allow={['admin']}><AdminUserDetailPage /></ProtectedRoute>} />
              <Route path="admin/verification" element={<ProtectedRoute allow={['admin']}><AdminVerificationPage /></ProtectedRoute>} />
              <Route path="admin/verification/:organizationId" element={<ProtectedRoute allow={['admin']}><AdminVerificationDetailPage /></ProtectedRoute>} />
              <Route path="admin/leads" element={<ProtectedRoute allow={['admin']}><AdminLeadsPage /></ProtectedRoute>} />
              <Route path="admin/biogas" element={<ProtectedRoute allow={['admin']}><AdminBiogasPage /></ProtectedRoute>} />
              <Route path="admin/shipments" element={<ProtectedRoute allow={['admin']}><AdminShipmentsPage /></ProtectedRoute>} />
              <Route path="admin/audit" element={<ProtectedRoute allow={['admin']}><AdminAuditPage /></ProtectedRoute>} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
