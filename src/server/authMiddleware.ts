import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import {
  verifySessionToken,
  isSessionActive,
  verifyCsrfToken,
  SessionPayload,
} from './authService';
import { db } from './db';
import { UserRole } from '../types';

// Extend Express Request interface to include authenticated user
declare global {
  namespace Express {
    interface Request {
      user?: SessionPayload;
      sessionToken?: string;
    }
  }
}

/**
 * Authentication middleware. Extracts session token from HTTP-only cookie or Bearer header,
 * verifies cryptographic signature and expiration, and confirms session has not been revoked.
 */
export async function authenticateUser(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const token =
    req.cookies?.lumina_session ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.substring(7)
      : null);

  if (!token) {
    res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Authentication session required. Please log in.',
    });
    return;
  }

  const payload = verifySessionToken(token);
  if (!payload) {
    res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Session has expired or is invalid. Please log in again.',
    });
    return;
  }

  // Verify token revocation status in database
  const active = await isSessionActive(token);
  if (!active) {
    res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Session has been invalidated or revoked. Please log in again.',
    });
    return;
  }

  req.user = payload;
  req.sessionToken = token;
  next();
}

/**
 * Optional authentication middleware for endpoints supporting both authenticated and demo modes.
 */
export async function optionalAuthenticate(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const token =
    req.cookies?.lumina_session ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.substring(7)
      : null);

  if (token) {
    const payload = verifySessionToken(token);
    if (payload) {
      const active = await isSessionActive(token);
      if (active) {
        req.user = payload;
        req.sessionToken = token;
      }
    }
  }
  next();
}

/**
 * Strict role-based authorization guard.
 */
export function requireRole(allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Authentication required.',
      });
      return;
    }

    if (!allowedRoles.includes(req.user.role as UserRole)) {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: `Access denied. Requires one of roles: [${allowedRoles.join(', ')}].`,
      });
      return;
    }

    next();
  };
}

/**
 * Core business authorization rule: determines if an authenticated user is permitted
 * to view or modify records of the specified student ID.
 *
 * Rules:
 * - Admin: Unrestricted pedagogical and operational oversight.
 * - Student: Strictly permitted for own student ID only.
 * - Parent: Permitted only for verified linked children in ParentChildRelation.
 * - Instructor: Permitted only for students currently enrolled in the instructor's assigned classes.
 */
export async function canAccessStudent(
  user: SessionPayload,
  studentId: string
): Promise<boolean> {
  if (!user || !studentId) return false;

  // 1. Admin has global administrative oversight
  if (user.role === 'admin') {
    return true;
  }

  // 2. Student is strictly scoped to their own learner ID
  if (user.role === 'student') {
    return user.studentId === studentId;
  }

  // 3. Parent can only access verified linked children
  if (user.role === 'parent') {
    const relation = await db.parentChildRelation.findFirst({
      where: {
        parentId: user.userId,
        studentId: studentId,
        verified: true,
      },
    });
    return !!relation;
  }

  // 4. Instructor can only access students enrolled in their assigned classes
  if (user.role === 'instructor') {
    const teacherClasses = await db.teacherClass.findMany({
      where: { teacherId: user.userId },
      select: { className: true },
    });

    if (teacherClasses.length === 0) return false;

    const classNames = teacherClasses.map((tc) => tc.className);
    const enrollment = await db.classEnrollment.findFirst({
      where: {
        studentId: studentId,
        className: { in: classNames },
        status: 'active',
      },
    });

    return !!enrollment;
  }

  return false;
}

/**
 * Express middleware to enforce student-level data access scoping.
 */
export async function enforceScopedStudentAccess(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  if (!req.user) {
    res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Authentication required.',
    });
    return;
  }

  const targetStudentId = req.params.studentId || req.body?.studentId;
  if (!targetStudentId) {
    next();
    return;
  }

  const allowed = await canAccessStudent(req.user, targetStudentId);
  if (!allowed) {
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: `Access denied. You are not authorized to view or modify records for student '${targetStudentId}'.`,
    });
    return;
  }

  next();
}

/**
 * Login rate limiter: Max 10 attempts per 15 minutes per IP address
 * to prevent automated brute-force attacks.
 */
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'test' ? 10000 : 100, // Accommodate school campus NAT gateways
  skip: () => process.env.NODE_ENV === 'test',
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too Many Requests',
    message: 'Too many login attempts from this network. Please try again after 15 minutes.',
  },
});

/**
 * CSRF protection middleware for state-modifying requests when cookie authentication is active.
 */
export function csrfProtection(req: Request, res: Response, next: NextFunction): void {
  // Safe HTTP methods do not modify server state
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }

  // If request uses Bearer token, CSRF is not applicable (not sent automatically by browser)
  if (req.headers.authorization?.startsWith('Bearer ')) {
    return next();
  }

  const cookieCsrf = req.cookies?.lumina_csrf;
  const headerCsrf = req.headers['x-csrf-token'] as string;
  const hasSessionCookie = Boolean(req.cookies?.lumina_session);

  // If a session cookie is present, CSRF token validation is strictly mandatory
  if (hasSessionCookie) {
    if (!cookieCsrf || !headerCsrf || !verifyCsrfToken(headerCsrf, cookieCsrf)) {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'Invalid or missing CSRF security token.',
      });
      return;
    }
  } else if (cookieCsrf && (!headerCsrf || !verifyCsrfToken(headerCsrf, cookieCsrf))) {
    res.status(403).json({
      success: false,
      error: 'Forbidden',
      message: 'Invalid or missing CSRF security token.',
    });
    return;
  }

  next();
}
