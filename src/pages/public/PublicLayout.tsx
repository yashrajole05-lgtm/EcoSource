import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EcoBot } from '@/components/chat/EcoBot';
import { EcoSourceLogo } from '@/components/brand/EcoSourceLogo';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/materials', label: 'Marketplace' },
  { to: '/suppliers', label: 'Suppliers' },
  { to: '/biogas', label: 'Biogas' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/sustainability', label: 'Sustainability' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-sage-50">
      <header className="sticky top-0 z-40 border-b border-sage-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center">
            <EcoSourceLogo variant="horizontal" theme="light" size="md" />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === link.to ? 'bg-forest-50 text-forest-700' : 'text-ink-600 hover:bg-sage-100 hover:text-ink-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link to="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-ink-700 hover:bg-sage-100">Sign In</Link>
            <Link to="/register" className="rounded-lg bg-[#E77817] px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-[#cf6710]">Get Started</Link>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-md p-2 text-ink-600 hover:bg-sage-100 xl:hidden">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="space-y-1 border-t border-sage-200 bg-white px-4 py-3 xl:hidden">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-600 hover:bg-sage-100">
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-sage-200 pt-2">
              <Link to="/login" className="flex-1 rounded-lg border border-sage-200 px-4 py-2 text-center text-sm font-medium">Sign In</Link>
              <Link to="/register" className="flex-1 rounded-lg bg-[#E77817] px-4 py-2 text-center text-sm font-semibold text-white">Get Started</Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 animate-fade-in">
        <Outlet />
      </main>

      <footer className="border-t border-sage-200 bg-forest-950 text-forest-50">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
            <div className="col-span-2">
              <div className="mb-4">
                <EcoSourceLogo variant="horizontal" theme="dark" showTagline size="md" />
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-forest-100/80">
                Powering sustainable supply chains. A B2B exchange for biomass, agri-residue and biogas services across India.
              </p>
              <p className="mt-4 text-sm text-forest-100/70">care@ecosource.in · +91 22 4000 2180</p>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-forest-200">Platform</p>
              <ul className="space-y-2 text-sm">
                <li><Link to="/materials" className="hover:text-white">Marketplace</Link></li>
                <li><Link to="/suppliers" className="hover:text-white">Suppliers</Link></li>
                <li><Link to="/biogas" className="hover:text-white">Biogas</Link></li>
                <li><Link to="/how-it-works" className="hover:text-white">How It Works</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-forest-200">Company</p>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="hover:text-white">About</Link></li>
                <li><Link to="/sustainability" className="hover:text-white">Sustainability</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-forest-200">Account</p>
              <ul className="space-y-2 text-sm">
                <li><Link to="/login" className="hover:text-white">Sign In</Link></li>
                <li><Link to="/register" className="hover:text-white">Register</Link></li>
                <li><Link to="/compare" className="hover:text-white">Compare materials</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-xs text-forest-200">© 2026 EcoSource. Demo platform with Indian sample data.</p>
            <p className="text-xs text-forest-200">Mumbai · New Delhi · Bengaluru</p>
          </div>
        </div>
      </footer>
      <EcoBot />
    </div>
  );
}
