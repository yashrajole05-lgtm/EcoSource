import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { homeForRole } from '@/utils/roles';
import type { UserRole } from '@/types';

interface ProtectedRouteProps {
  allow?: UserRole[];
  children: React.ReactNode;
}

export function ProtectedRoute({ allow, children }: ProtectedRouteProps) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (allow && !allow.includes(user.role)) {
    return <Navigate to={homeForRole(user.role)} replace />;
  }

  return <>{children}</>;
}
