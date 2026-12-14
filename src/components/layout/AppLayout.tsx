import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { AppHeader } from './AppHeader';
import { EcoBot } from '@/components/chat/EcoBot';
import { useAuth } from '@/context/AuthContext';

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const showOnboardingPrompt = user && user.onboardingComplete === false && location.pathname !== '/app/onboarding';

  return (
    <div className="flex h-screen overflow-hidden bg-sage-50">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0">
        <Sidebar />
      </aside>

      {/* Mobile sidebar drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-ink-900/30 backdrop-blur-sm animate-fade-in" onClick={() => setMobileOpen(false)} />
          <div className="relative w-64 max-w-[80vw] animate-slide-in">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Main workspace */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <AppHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 animate-fade-in">
            {showOnboardingPrompt && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <span>Finish setting up your organization profile to complete onboarding.</span>
                <Link to="/app/onboarding" className="font-semibold text-forest-800 underline">Complete onboarding</Link>
              </div>
            )}
            <Outlet />
          </div>
        </main>
      </div>
      <EcoBot />
    </div>
  );
}
