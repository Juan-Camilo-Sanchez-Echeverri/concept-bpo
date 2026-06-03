import { Suspense, type ReactNode } from 'react';

import { PageLoader } from '@/components/ui/PageLoader';

export const withSuspense = (element: ReactNode) => (
  <Suspense fallback={<PageLoader />}>{element}</Suspense>
);
