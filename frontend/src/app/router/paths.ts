export const ROUTES = {
  login: '/login',
  dashboard: (tenantSlug: string) => `/${tenantSlug}/dashboard`,
  dashboardPath: '/:tenantSlug/dashboard',
} as const;
