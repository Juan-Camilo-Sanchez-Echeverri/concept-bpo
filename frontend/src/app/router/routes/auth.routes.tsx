import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

import { ROUTES } from '../paths';
import { withSuspense } from '../lazy';

const LoginPage = lazy(() =>
  import('@/features/auth/pages/LoginPage').then((m) => ({
    default: m.LoginPage,
  })),
);

export const authRoutes: RouteObject[] = [
  {
    path: ROUTES.login,
    element: withSuspense(<LoginPage />),
  },
];
