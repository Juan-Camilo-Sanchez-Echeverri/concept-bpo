import type { CorsOptions } from 'cors';

import { envs } from './envs.config';

export const corsConfig: CorsOptions = {
  origin: envs.corsOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Tenant-ID'],
};
