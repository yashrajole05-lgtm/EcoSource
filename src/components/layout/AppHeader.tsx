import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Bell, Search, CheckCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { homeForRole } from '@/utils/roles';
import { listNotifications, markAllNotificationsRead, markNotificationRead } from '@/data/store';
import { SearchInput } from '@/components/ui';

interface AppHeaderProps {
  onMenuClick: () => void;
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [, setTick] = useState(0);

  const notifications = user ? listNotifications(user.id) : [];
  const unread = notifications.filter((n) => !n.read).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    if (user?.role === 'buyer' || user?.role === 'admin') {
      navigate('/app/marketplace');
    } else if (user?.role === 'logistics') {
      navigate('/app/shipments');
    } else {
      navigate('/app/supplier/products');
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-sage-200 bg-white/85 backdrop-blur-md px-4 sm:px-6">
      <button onClick={onMenuClick} className="lg:hidden rounded-md p-2 text-ink-600 hover:bg-sage-100 transition-colors focus-ring">
        <Menu className="h-5 w-5" />
      </button>

      <form onSubmit={handleSearch} className={`${showSearch ? 'block' : 'hidden'} md:block flex-1 max-w-md`}>
        <SearchInput
          placeholder="Search materials, suppliers, RFQs..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </form>

      <div className="flex-1 md:hidden" />

      <button onClick={() => setShowSearch(!showSearch)} className="md:hidden rounded-md p-2 text-ink-600 hover:bg-sage-100 transition-colors focus-ring">
        <Search className="h-5 w-5" />
      </button>

      <div className="relative">
        <button
          onClick={() => setNotifOpen((o) => !o)}
          aria-label="Notifications"
          className="relative rounded-md p-2 text-ink-600 hover:bg-sage-100 transition-colors focus-ring"
        >
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-teal-500 ring-2 ring-white" />
          )}
        </button>

        {notifOpen && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
            <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-xl border border-sage-200 bg-white shadow-pop">
              <div className="flex items-center justify-between border-b border-sage-100 px-4 py-2.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                  Notifications {unread > 0 ? `(${unread})` : ''}
                </p>
                {user && unread > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      markAllNotificationsRead(user.id);
                      setTick((t) => t + 1);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-forest-700 hover:text-forest-800"
                  >
                    <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-72 divide-y divide-sage-100 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="px-4 py-6 text-center text-xs text-ink-500">No notifications yet.</p>
                ) : (
                  notifications.slice(0, 8).map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(n.id);
                        setTick((t) => t + 1);
                        setNotifOpen(false);
                        if (n.link) navigate(n.link);
                      }}
                      className={`block w-full px-4 py-3 text-left transition hover:bg-sage-50 ${!n.read ? 'bg-forest-50/40' : ''}`}
                    >
                      <p className="text-xs font-semibold text-ink-900">{n.title}</p>
                      <p className="mt-0.5 text-xs text-ink-600">{n.body}</p>
                    </button>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>

      <Link to={homeForRole(user?.role ?? 'buyer')} className="flex items-center gap-2.5 rounded-lg p-1 hover:bg-sage-100 transition-colors">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-100 text-forest-700 text-xs font-semibold">
          {user?.initials ?? 'U'}
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-sm font-medium text-ink-800 leading-none">{user?.name ?? 'User'}</p>
          <p className="text-xs text-ink-500 mt-0.5">{user?.organizationName ?? 'EcoSource'}</p>
        </div>
      </Link>
    </header>
  );
}
