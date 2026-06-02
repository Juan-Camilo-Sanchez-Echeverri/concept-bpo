import * as joi from 'joi';

import { config } from 'dotenv';

config();

interface EnvVars {
  PORT: number;

  POSTGRES_HOST: string;
  POSTGRES_PORT: number;
  POSTGRES_USER: string;
  POSTGRES_PASSWORD: string;
  POSTGRES_DB: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  CORS_ORIGINS: string[];
}

const envSchema = joi
  .object<EnvVars>({
    PORT: joi.number().default(4000),
    POSTGRES_HOST: joi.string().required(),
    POSTGRES_PORT: joi.number().required(),
    POSTGRES_USER: joi.string().required(),
    POSTGRES_PASSWORD: joi.string().required(),
    POSTGRES_DB: joi.string().required(),
    JWT_SECRET: joi.string().min(16).required(),
    JWT_EXPIRES_IN: joi.string().default('8h'),
    CORS_ORIGINS: joi.array().items(joi.string()).required(),
  })
  .unknown(true);

const { error, value } = envSchema.validate(
  { ...process.env, CORS_ORIGINS: process.env['CORS_ORIGINS']?.split(',') },
  { abortEarly: false },
);

if (error) {
  throw new Error(`Config validation error:\n${error.message}`);
}

const envVars = value as EnvVars;

export const envs = {
  port: envVars.PORT,
  dbHost: envVars.POSTGRES_HOST,
  dbPort: envVars.POSTGRES_PORT,
  dbUser: envVars.POSTGRES_USER,
  dbPassword: envVars.POSTGRES_PASSWORD,
  dbName: envVars.POSTGRES_DB,
  jwtSecret: envVars.JWT_SECRET,
  jwtExpiresIn: envVars.JWT_EXPIRES_IN,
  corsOrigins: envVars.CORS_ORIGINS,
};
