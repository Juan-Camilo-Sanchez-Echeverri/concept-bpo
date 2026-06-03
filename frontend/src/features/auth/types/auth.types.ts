import type { Tenant, User } from '@/types';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  tenant: Tenant;
}

export interface LoginArgs extends LoginCredentials {
  slug: string;
}
