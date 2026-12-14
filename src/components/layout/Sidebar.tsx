import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Building2, FileText, FileCheck2, ShoppingBag, Truck,
  ShieldCheck, Users, ScrollText, Sparkles, Store, Settings, Receipt, Flame,
  FolderTree, UserCheck, Briefcase,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { homeForRole } from '@/utils/roles';
import { EcoSourceLogo } from '@/components/brand/EcoSourceLogo';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import type { UserRole } from '@/types';

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const buyerNav: NavItem[] = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/marketplace', label: 'Marketplace', icon: Store },
  { to: '/app/suppliers', label: 'Suppliers', icon: Building2 },
  { to: '/app/rfqs', label: 'RFQs', icon: FileText },
  { to: '/app/quotations', label: 'Quotations', icon: FileCheck2 },
  { to: '/app/purchase-orders', label: 'Purchase Orders', icon: ShoppingBag },
  { to: '/app/shipments', label: 'Shipments', icon: Truck },
  { to: '/app/payments', label: 'Payments', icon: Receipt },
  { to: '/app/biogas', label: 'Biogas', icon: Flame },
];

const supplierNav: NavItem[] = [
  { to: '/app/supplier/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/supplier/products', label: 'Products', icon: Package },
  { to: '/app/supplier/rfqs', label: 'RFQ Inbox', icon: FileText },
  { to: '/app/supplier/quotations', label: 'Quotations', icon: FileCheck2 },
  { to: '/app/supplier/orders', label: 'Purchase Orders', icon: ShoppingBag },
  { to: '/app/supplier/fulfillment', label: 'Fulfillment', icon: Truck },
  { to: '/app/shipments', label: 'Shipments', icon: Briefcase },
  { to: '/app/payments', label: 'Payments', icon: Receipt },
];

const logisticsNav: NavItem[] = [
  { to: '/app/logistics', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/logistics/jobs', label: 'Job Board', icon: Briefcase },
  { to: '/app/shipments', label: 'All Shipments', icon: Truck },
];

const adminNav: NavItem[] = [
  { to: '/app/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/admin/marketplace', label: 'Marketplace', icon: Store },
  { to: '/app/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/app/admin/organizations', label: 'Organizations', icon: Building2 },
  { to: '/app/admin/users', label: 'Users', icon: Users },
  { to: '/app/admin/verification', label: 'Verification', icon: ShieldCheck },
  { to: '/app/admin/shipments', label: 'Shipments', icon: Truck },
  { to: '/app/admin/biogas', label: 'Biogas Requests', icon: Flame },
  { to: '/app/admin/leads', label: 'Leads', icon: UserCheck },
  { to: '/app/admin/audit', label: 'Audit Logs', icon: ScrollText },
];

function navForRole(role: UserRole): NavItem[] {
  if (role === 'supplier') return supplierNav;
  if (role === 'admin') return adminNav;
  if (role === 'logistics') return logisticsNav;
  return buyerNav;
}

function roleLabel(role: UserRole) {
  if (role === 'supplier') return 'Supplier Portal';
  if (role === 'admin') return 'Admin Portal';
  if (role === 'logistics') return 'Logistics Portal';
  return 'Buyer Portal';
}

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { user, switchRole, signOut } = useAuth();
  const navigate = useNavigate();
  const activeRole = user?.role ?? 'buyer';
  const nav = navForRole(activeRole);

  const isAdmin = activeRole === 'admin' || user?.roles?.includes('admin');
  const allowedRoles: UserRole[] = isAdmin
    ? ['buyer', 'supplier', 'logistics', 'admin']
    : user?.roles?.length
    ? user.roles
    : [activeRole];

  const handleSwitchRole = (role: UserRole) => {
    switchRole(role);
    navigate(homeForRole(role));
    onNavigate?.();
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="flex h-full flex-col bg-white border-r border-sage-200">
      {/* Logo */}
      <div className="flex h-16 items-center px-4 border-b border-sage-200">
        <EcoSourceLogo variant="horizontal" theme="light" size="sm" subtitle={roleLabel(activeRole)} />
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-4">
        <p className="px-3 mb-2 text-2xs font-semibold uppercase tracking-wider text-ink-400">Workspace</p>
        <div className="space-y-0.5">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/app/logistics'}
              onClick={onNavigate}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Role switcher & account menu */}
      <div className="px-3 py-3 border-t border-sage-200">
        <Dropdown
          align="left"
          trigger={
            <div className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-sage-50 transition-colors cursor-pointer">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-100 text-forest-700 text-xs font-semibold">
                {user?.initials ?? 'U'}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="truncate text-sm font-medium text-ink-800">{user?.name ?? 'User'}</p>
                <p className="truncate text-xs text-ink-500">{user?.organizationName ?? 'EcoSource'}</p>
              </div>
            </div>
          }
        >
          {({ close }) => (
            <>
              <div className="px-3 py-2 border-b border-sage-100">
                <p className="text-xs font-semibold text-ink-400 uppercase">Workspace</p>
              </div>
              {allowedRoles.includes('buyer') && (
                <DropdownItem icon={<LayoutDashboard className="h-4 w-4" />} onClick={() => { handleSwitchRole('buyer'); close(); }}>
                  Buyer Portal {activeRole === 'buyer' ? '✓' : ''}
                </DropdownItem>
              )}
              {allowedRoles.includes('supplier') && (
                <DropdownItem icon={<Package className="h-4 w-4" />} onClick={() => { handleSwitchRole('supplier'); close(); }}>
                  Supplier Portal {activeRole === 'supplier' ? '✓' : ''}
                </DropdownItem>
              )}
              {allowedRoles.includes('logistics') && (
                <DropdownItem icon={<Truck className="h-4 w-4" />} onClick={() => { handleSwitchRole('logistics'); close(); }}>
                  Logistics Portal {activeRole === 'logistics' ? '✓' : ''}
                </DropdownItem>
              )}
              {allowedRoles.includes('admin') && (
                <DropdownItem icon={<ShieldCheck className="h-4 w-4" />} onClick={() => { handleSwitchRole('admin'); close(); }}>
                  Admin Portal {activeRole === 'admin' ? '✓' : ''}
                </DropdownItem>
              )}
              <div className="border-t border-sage-100 my-1" />
              <DropdownItem icon={<Settings className="h-4 w-4" />} onClick={() => { navigate('/app/settings'); onNavigate?.(); close(); }}>
                Settings
              </DropdownItem>
              <DropdownItem destructive icon={<Sparkles className="h-4 w-4" />} onClick={() => { handleSignOut(); close(); }}>
                Sign out
              </DropdownItem>
            </>
          )}
        </Dropdown>
      </div>
    </div>
  );
}
