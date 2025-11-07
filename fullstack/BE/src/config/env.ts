import dotenv from 'dotenv';

dotenv.config();

export interface EnvConfig {
  port: number;
  logLevel: string;
  corsOrigin: string;
  nodeEnv: string;
}

export function loadEnv(): EnvConfig {
  const port = parseInt(process.env.PORT || '3000', 10);
  const logLevel = process.env.LOG_LEVEL || 'info';
  const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:4200';
  const nodeEnv = process.env.NODE_ENV || 'development';

  if (isNaN(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT: ${process.env.PORT}`);
  }

  return {
    port,
    logLevel,
    corsOrigin,
    nodeEnv,
  };
}

export const env = loadEnv();

