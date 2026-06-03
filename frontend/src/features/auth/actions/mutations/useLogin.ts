import { useMutation } from '@tanstack/react-query';

import { useAppDispatch } from '@/store/hooks';
import { setTenant } from '@/store/slices/tenant.slice';
import { setCredentials } from '@/store/slices/auth.slice';

import { getTenantBySlug, login } from '@/features/auth/api/auth.api';
import type { LoginArgs } from '@/features/auth/types/auth.types';

export const useLogin = () => {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async ({ slug, email, password }: LoginArgs) => {
      const tenant = await getTenantBySlug(slug.trim());

      dispatch(setTenant(tenant));

      const { token, user } = await login({ email, password });

      return { tenant, token, user };
    },
    onSuccess: ({ token, user }) => {
      dispatch(setCredentials({ token, user }));
    },
  });
};
