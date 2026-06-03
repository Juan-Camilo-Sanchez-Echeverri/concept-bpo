import { api } from '@/lib/http';

import type { Tenant } from '@/types';

import type {
  LoginCredentials,
  LoginResponse,
} from '@/features/auth/types/auth.types';

export const getTenantBySlug = async (slug: string): Promise<Tenant> => {
  const { data } = await api.get<Tenant>(`/auth/tenant/${slug}`);

  return data;
};

export const login = async (
  credentials: LoginCredentials,
): Promise<LoginResponse> => {
  const { data } = await api.post<LoginResponse>('/auth/login', credentials);

  return data;
};
