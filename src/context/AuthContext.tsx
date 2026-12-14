import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { signIn as apiSignIn, register as apiRegister, signOut as apiSignOut } from '@/api';
import type { User, UserRole } from '@/types';

interface AuthCtx {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<User>;
  register: (payload: { name: string; email: string; password: string; role: UserRole; organizationName: string }) => Promise<User>;
  signOut: () => Promise<void>;
  switchRole: (role: UserRole) => void;
  adoptSession: (user: User, token: string) => void;
  updateUser: (next: User) => void;
}

const Ctx = createContext<AuthCtx | null>(null);

const STORAGE_KEY = 'ecosource.user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else sessionStorage.removeItem(STORAGE_KEY);
  };

  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const { user: u, token } = await apiSignIn({ email, password });
      localStorage.setItem('ecosource.token', token);
      persist(u);
      return u;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload: { name: string; email: string; password: string; role: UserRole; organizationName: string }) => {
    setLoading(true);
    try {
      const { user: u, token } = await apiRegister(payload);
      localStorage.setItem('ecosource.token', token);
      persist(u);
      return u;
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    await apiSignOut();
    localStorage.removeItem('ecosource.token');
    persist(null);
  }, []);

  const adoptSession = useCallback((next: User, token: string) => {
    localStorage.setItem('ecosource.token', token);
    persist(next);
  }, []);

  const updateUser = useCallback((next: User) => {
    persist(next);
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    setUser((prev) => {
      if (!prev) return prev;
      const isAdmin = prev.role === 'admin' || prev.roles?.includes('admin');
      if (!isAdmin && prev.roles && !prev.roles.includes(role)) {
        return prev;
      }
      const updated = { ...prev, role };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <Ctx.Provider value={{ user, loading, signIn, register, signOut, switchRole, adoptSession, updateUser }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
