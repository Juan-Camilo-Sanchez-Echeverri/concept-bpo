import { Pool } from 'pg';

import { envs } from './envs.config';

export const pool = new Pool({
  host: envs.dbHost,
  port: envs.dbPort,
  user: envs.dbUser,
  password: envs.dbPassword,
  database: envs.dbName,
});
