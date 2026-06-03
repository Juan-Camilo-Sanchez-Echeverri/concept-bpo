import { createBrowserRouter, Navigate } from 'react-router-dom';

import { ROUTES } from './paths';
import { ProtectedRoute } from './ProtectedRoute';

import { authRoutes } from './routes/auth.routes';
import { recordsRoutes } from './routes/records.routes';

export const router = createBrowserRouter([
  ...authRoutes,
  {
    element: <ProtectedRoute />,
    children: recordsRoutes,
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.login} replace />,
  },
]);
