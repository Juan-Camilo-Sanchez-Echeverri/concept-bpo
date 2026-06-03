import { Navigate, Outlet, useParams } from 'react-router-dom';

import { useAppSelector } from '@/store/hooks';

import { ROUTES } from './paths';

export const ProtectedRoute = () => {
  const token = useAppSelector((s) => s.auth.token);
  const tenantSlug = useAppSelector((s) => s.tenant.slug);
  const { tenantSlug: urlSlug } = useParams<{ tenantSlug: string }>();

  if (!token || !tenantSlug) {
    return <Navigate to={ROUTES.login} replace />;
  }

  if (urlSlug && urlSlug !== tenantSlug) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <Outlet />;
};
