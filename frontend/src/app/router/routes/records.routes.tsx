import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

import { ROUTES } from '../paths';
import { withSuspense } from '../lazy';

const DashboardPage = lazy(() =>
  import('@/features/records/pages/DashboardPage').then((m) => ({
    default: m.DashboardPage,
  })),
);

export const recordsRoutes: RouteObject[] = [
  {
    path: ROUTES.dashboardPath,
    element: withSuspense(<DashboardPage />),
  },
];
