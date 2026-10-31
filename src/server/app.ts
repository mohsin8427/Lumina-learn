import express from 'express';
import cookieParser from 'cookie-parser';
import { aiRouter } from './aiRoutes';
import { progressRouter } from './progressRoutes';
import { authRouter } from './authRoutes';
import { adminRouter } from './adminRoutes';
import { curriculumRouter } from './curriculumRoutes';
import { checkDatabaseHealth } from './db';

export const expressApp = express();

/**
 * Validates critical production secrets and environment variables.
 * Fails fast on production startup if required secrets or configurations are insecure or missing.
 */
export function validateProductionEnvironment(): { ok: boolean; issues: string[] } {
  const issues: string[] = [];
  if (process.env.NODE_ENV === 'production') {
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.includes('dev-session-token-secret')) {
      issues.push('JWT_SECRET is missing or using default development secret.');
    }
    if (
      !process.env.COOKIE_SECRET ||
      process.env.COOKIE_SECRET.includes('cookie-signing-secret') ||
      process.env.COOKIE_SECRET.includes('lumina-learn-cookie-secret-2026')
    ) {
      issues.push('COOKIE_SECRET is missing or using default development secret.');
    }
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.startsWith('file:')) {
      issues.push('DATABASE_URL is missing or pointing to SQLite file instead of production PostgreSQL database.');
    }
    if (!process.env.OPENROUTER_API_KEY) {
      issues.push('OPENROUTER_API_KEY is missing.');
    }
  }
  return { ok: issues.length === 0, issues };
}

// Fail fast on startup in production if environment validation fails
const envCheck = validateProductionEnvironment();
if (process.env.NODE_ENV === 'production' && !envCheck.ok) {
  const errMsg = '[Production Security Failure]: Insecure environment configuration:\n' + envCheck.issues.join('\n');
  console.error(errMsg);
  throw new Error(errMsg);
}

// Security headers and allowed origins configuration
expressApp.use((req, res, next) => {
  const allowedOrigin = process.env.APP_URL || 'http://localhost:3000';
  const origin = req.headers.origin;
  if (origin && (origin === allowedOrigin || process.env.NODE_ENV !== 'production')) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-csrf-token, x-user-role, x-student-id');
  }
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

// Security and parsing middleware
expressApp.use(express.json({ limit: '1mb' }));
expressApp.use(cookieParser(process.env.COOKIE_SECRET || 'lumina-learn-cookie-secret-2026'));

// Mount Modular API Routers
expressApp.use('/api/auth', authRouter);
expressApp.use('/api/progress', progressRouter);
expressApp.use('/api/admin', adminRouter);
expressApp.use('/api/ai', aiRouter);
expressApp.use('/api/curriculum', curriculumRouter);

// Global health check with genuine database connectivity verification
expressApp.get('/api/health', async (_req, res) => {
  const dbHealth = await checkDatabaseHealth();

  res.json({
    status: dbHealth.connected ? 'ok' : 'degraded',
    service: 'LuminaLearn Express AI API',
    database: {
      connected: dbHealth.connected,
      status: dbHealth.status,
      latencyMs: dbHealth.latencyMs,
      engine: 'PostgreSQL / SQLite via Prisma ORM',
    },
    timestamp: new Date().toISOString(),
  });
});

export default expressApp;
