import { PrismaClient } from '@prisma/client';

// Prevent multiple instances of Prisma Client in development / HMR environments
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = db;
}

/**
 * Validates database connectivity and returns safe health metadata without exposing infrastructure credentials.
 */
export async function checkDatabaseHealth(): Promise<{
  connected: boolean;
  status: 'ok' | 'error';
  latencyMs?: number;
  error?: string;
}> {
  const start = Date.now();
  try {
    // Lightweight raw query to confirm connection
    await db.$queryRawUnsafe('SELECT 1');
    return {
      connected: true,
      status: 'ok',
      latencyMs: Date.now() - start,
    };
  } catch (err: any) {
    return {
      connected: false,
      status: 'error',
      error: 'Database connection check failed',
    };
  }
}
