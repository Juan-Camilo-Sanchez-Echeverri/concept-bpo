import axios from 'axios';

import { store, resetStore } from '@/store';
import { ROUTES } from '@/app/router/paths';

const BASE = (import.meta.env.VITE_API_URL as string) || '';

export const api = axios.create({
  baseURL: BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const { tenant, auth } = store.getState();

  if (tenant.id) {
    config.headers['X-Tenant-ID'] = tenant.id;
  }

  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(resetStore());

      if (window.location.pathname !== ROUTES.login) {
        window.location.replace(ROUTES.login);
      }
    }

    return Promise.reject(error);
  },
);
