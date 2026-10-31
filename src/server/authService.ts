import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'lumina-academy-fallback-jwt-secret-do-not-use-in-production-2026';
const SESSION_DURATION_SECONDS = parseInt(process.env.SESSION_DURATION_SECONDS || '86400', 10); // 24 hours

export interface SessionPayload {
  userId: string;
  username: string;
  role: 'student' | 'parent' | 'instructor' | 'admin';
  name: string;
  studentId?: string; // Set when authenticating as student
}

/**
 * Securely hashes a plaintext password using bcrypt (cost factor 10).
 */
export async function hashPassword(plaintext: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plaintext, salt);
}

/**
 * Validates a plaintext password against a stored bcrypt hash.
 */
export async function verifyPassword(plaintext: string, hash: string): Promise<boolean> {
  if (!plaintext || !hash) return false;
  return bcrypt.compare(plaintext, hash);
}

/**
 * Computes a SHA-256 digest of a session token for secure database lookup.
 * Storing only hashes in the database prevents token disclosure if the DB is read.
 */
export function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

/**
 * Signs a cryptographic JSON Web Token for the authenticated user session.
 */
export function generateSessionToken(payload: SessionPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: SESSION_DURATION_SECONDS,
    algorithm: 'HS256',
    jwtid: crypto.randomUUID(),
  });
}

/**
 * Verifies and decodes a session token. Returns null if invalid or expired.
 */
export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    return decoded as SessionPayload;
  } catch (err) {
    return null;
  }
}

/**
 * Generates a cryptographically random CSRF token.
 */
export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Validates a CSRF token using constant-time comparison to prevent timing attacks.
 */
export function verifyCsrfToken(clientToken?: string, serverToken?: string): boolean {
  if (!clientToken || !serverToken) return false;
  if (clientToken.length !== serverToken.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(clientToken), Buffer.from(serverToken));
  } catch {
    return false;
  }
}

/**
 * Persists an active session into the database with expiration and device metadata.
 */
export async function recordDatabaseSession(
  userId: string,
  token: string,
  ipAddress?: string,
  userAgent?: string
) {
  try {
    const tokenHash = hashToken(token);
    const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);

    return await db.session.upsert({
      where: { tokenHash },
      update: {
        userId,
        expiresAt,
        revokedAt: null,
        ipAddress: ipAddress || null,
        userAgent: userAgent || null,
      },
      create: {
        userId,
        tokenHash,
        ipAddress: ipAddress || null,
        userAgent: userAgent || null,
        expiresAt,
      },
    });
  } catch (err) {
    console.error('[Session Error]: Failed to persist session record in database', err);
    return null;
  }
}

/**
 * Explicitly revokes a session in the database (used on logout).
 */
export async function revokeDatabaseSession(token: string): Promise<boolean> {
  try {
    const tokenHash = hashToken(token);
    await db.session.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return true;
  } catch (err) {
    console.error('[Session Revocation Error]:', err);
    return false;
  }
}

/**
 * Validates whether a token has been revoked in the database or has expired.
 */
export async function isSessionActive(token: string): Promise<boolean> {
  try {
    const tokenHash = hashToken(token);
    const session = await db.session.findUnique({
      where: { tokenHash },
    });

    if (!session) return false;
    if (session.revokedAt) return false;
    if (new Date() > session.expiresAt) return false;

    return true;
  } catch {
    // If DB check fails, fallback to JWT signature check only in degraded mode
    return false;
  }
}

const PIN_PEPPER = process.env.COOKIE_SECRET || process.env.JWT_SECRET || 'lumina-pin-secret-pepper-2026';

/**
 * Hashes a 4-digit student PIN using server-secret assisted HMAC-SHA256 and bcrypt.
 * Protects against offline rainbow table attacks and precomputation on the small 4-digit PIN space (10,000 combinations).
 */
export async function hashPin(pin: string): Promise<string> {
  const peppered = crypto.createHmac('sha256', PIN_PEPPER).update(pin.trim()).digest('hex');
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(peppered, salt);
}

/**
 * Verifies a student PIN against a stored peppered bcrypt hash or legacy plaintext PIN.
 */
export async function verifyPin(pin: string, storedHashOrPlain: string): Promise<boolean> {
  if (!pin || !storedHashOrPlain) return false;
  const cleanPin = pin.trim();
  if (storedHashOrPlain.startsWith('$2')) {
    const peppered = crypto.createHmac('sha256', PIN_PEPPER).update(cleanPin).digest('hex');
    return bcrypt.compare(peppered, storedHashOrPlain);
  }
  // Safe comparison for unmigrated seed data
  return cleanPin === storedHashOrPlain;
}

/**
 * Revokes all active database sessions for a specific user ID (used after credential or PIN resets).
 */
export async function revokeAllUserSessions(userId: string): Promise<boolean> {
  try {
    await db.session.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return true;
  } catch (err) {
    console.error('[Session Invalidation Error]:', err);
    return false;
  }
}

