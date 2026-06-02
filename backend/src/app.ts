import express, { Request, Response, NextFunction } from 'express';

import cors from 'cors';

import { envs } from '@config/envs.config';
import { corsConfig } from '@config/cors.config';

import { authRouter } from '@modules/auth/auth.routes';
import { recordsRouter } from '@modules/records/records.routes';

const app = express();

const versionApi = '1';
const prefix = '/api';

const apiBasePath = `${prefix}/v${versionApi}`;

app.use(cors(corsConfig));
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use(`${apiBasePath}/auth`, authRouter);
app.use(`${apiBasePath}/records`, recordsRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor.' });
});

app.listen(envs.port, () => {
  console.log(`Servidor escuchando en http://localhost:${envs.port}`);
});
