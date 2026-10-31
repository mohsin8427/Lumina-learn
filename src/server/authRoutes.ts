import { Router, Request, Response } from 'express';
import {
  hashPassword,
  verifyPassword,
  generateSessionToken,
  recordDatabaseSession,
  revokeDatabaseSession,
  generateCsrfToken,
  hashPin,
  verifyPin,
  revokeAllUserSessions,
} from './authService';
import {
  authenticateUser,
  loginRateLimiter,
  csrfProtection,
  requireRole,
  canAccessStudent,
} from './authMiddleware';
import { recordAuditEvent } from './auditService';
import { db } from './db';
import { CLASS_OPTIONS, getStandardGrade } from '../utils/curriculumUtils';

export const authRouter = Router();

// In-memory PIN failure tracking per student identifier to throttle repeated brute-force attempts
interface PinFailureRecord {
  count: number;
  lastFailureAt: number;
  lockedUntil?: number;
}
const studentPinFailures = new Map<string, PinFailureRecord>();

// GET /api/auth/csrf - Retrieve a new CSRF token and set cookie
authRouter.get('/csrf', (req: Request, res: Response) => {
  const csrfToken = generateCsrfToken();
  res.cookie('lumina_csrf', csrfToken, {
    httpOnly: false, // Accessible to client-side JS to send in X-CSRF-Token header
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000,
  });
  res.json({ success: true, csrfToken });
});

// POST /api/auth/register - Register new parent account (Public self-registration strictly for parents)
authRouter.post('/register', csrfProtection, async (req: Request, res: Response) => {
  try {
    const { username, password, email, role = 'parent', name } = req.body;

    if (!username || !password || !name) {
      res.status(400).json({
        success: false,
        error: 'Missing required fields: username, password, and name are required.',
      });
      return;
    }

    if (username.length < 3 || username.length > 30) {
      res.status(400).json({
        success: false,
        error: 'Username must be between 3 and 30 characters.',
      });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({
        success: false,
        error: 'Password must be at least 8 characters long.',
      });
      return;
    }

    // Public self-registration is strictly restricted to parent accounts.
    // Teacher and Administrator accounts must be provisioned by school administration.
    if (role !== 'parent') {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message:
          'Public self-registration is strictly restricted to parent accounts. Teacher and Administrator accounts must be provisioned by school administration.',
      });
      return;
    }

    // Check for username collision
    const existing = await db.user.findFirst({
      where: {
        OR: [{ username }, ...(email ? [{ email }] : [])],
      },
    });

    if (existing) {
      res.status(409).json({
        success: false,
        error: 'Username or email already in use.',
      });
      return;
    }

    const passwordHash = await hashPassword(password);
    const user = await db.user.create({
      data: {
        username,
        email: email || null,
        passwordHash,
        role: 'parent',
        name,
      },
    });

    await recordAuditEvent({
      actorUserId: user.id,
      actorRole: user.role,
      action: 'USER_REGISTERED',
      resource: `/users/${user.id}`,
      details: { username: user.username, role: user.role },
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    // Auto-login upon registration
    const token = generateSessionToken({
      userId: user.id,
      username: user.username,
      role: 'parent',
      name: user.name,
    });

    await recordDatabaseSession(user.id, token, req.ip, req.headers['user-agent']);

    res.cookie('lumina_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    const csrfToken = generateCsrfToken();
    res.cookie('lumina_csrf', csrfToken, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      success: true,
      message: 'Parent account created successfully.',
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
        email: user.email,
      },
      token,
      csrfToken,
    });
  } catch (err: any) {
    console.error('[Registration Error]:', err);
    res.status(500).json({ success: false, error: 'Registration failed due to server error.' });
  }
});

// POST /api/auth/login - Rate-limited secure credential login
authRouter.post('/login', loginRateLimiter, async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({
        success: false,
        error: 'Username and password are required.',
      });
      return;
    }

    const user = await db.user.findUnique({
      where: { username },
      include: {
        studentProfile: true,
        teacherClasses: true,
        parentChildren: { include: { student: true } },
      },
    });

    if (!user) {
      // Return generic error message to prevent account enumeration
      res.status(401).json({
        success: false,
        error: 'Invalid username or password.',
      });
      return;
    }

    const passwordValid = await verifyPassword(password, user.passwordHash);
    if (!passwordValid) {
      await recordAuditEvent({
        actorUserId: user.id,
        actorRole: user.role,
        action: 'LOGIN_FAILED',
        resource: '/api/auth/login',
        details: { reason: 'Incorrect password' },
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      });

      res.status(401).json({
        success: false,
        error: 'Invalid username or password.',
      });
      return;
    }

    // In production, block logins using known default development seed credentials
    if (process.env.NODE_ENV === 'production') {
      const knownSeedPasswords = ['Admin123!', 'Teacher123!', 'Parent123!', 'Student123!'];
      if (knownSeedPasswords.includes(password)) {
        await recordAuditEvent({
          actorUserId: user.id,
          actorRole: user.role,
          action: 'SEED_CREDENTIAL_BLOCKED',
          resource: '/api/auth/login',
          details: { reason: 'Default development seed credential blocked in production' },
          ipAddress: req.ip,
          userAgent: req.headers['user-agent'],
        });
        res.status(403).json({
          success: false,
          error: 'Forbidden',
          message: 'Default development seed credentials cannot be used in production. Please set a secure password.',
        });
        return;
      }
    }

    const payload = {
      userId: user.id,
      username: user.username,
      role: user.role as any,
      name: user.name,
      studentId: user.studentProfile?.id,
    };

    const token = generateSessionToken(payload);
    await recordDatabaseSession(user.id, token, req.ip, req.headers['user-agent']);

    res.cookie('lumina_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    const csrfToken = generateCsrfToken();
    res.cookie('lumina_csrf', csrfToken, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    await recordAuditEvent({
      actorUserId: user.id,
      actorRole: user.role,
      action: 'USER_LOGIN',
      resource: '/api/auth/login',
      details: { username: user.username, role: user.role },
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    res.json({
      success: true,
      message: 'Authentication successful.',
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
        email: user.email,
        studentId: user.studentProfile?.id,
        assignedClasses: user.teacherClasses || [],
        linkedChildren: user.parentChildren?.map((pc: any) => pc.student) || [],
      },
      token,
      csrfToken,
    });
  } catch (err: any) {
    console.error('[Login Error]:', err);
    res.status(500).json({ success: false, error: 'Login failed due to server error.' });
  }
});

// POST /api/auth/student-pin-login - COPPA-compliant learner login using student PIN/code
authRouter.post('/student-pin-login', loginRateLimiter, async (req: Request, res: Response) => {
  try {
    const { studentId, pin } = req.body;

    if (!studentId || !pin) {
      res.status(400).json({
        success: false,
        error: 'Student identifier and PIN are required.',
      });
      return;
    }

    const cleanedPin = String(pin).trim();
    if (!/^\d{4}$/.test(cleanedPin)) {
      res.status(400).json({
        success: false,
        error: 'Invalid PIN format',
        message: 'Student PIN must be exactly four numeric digits (0-9).',
      });
      return;
    }

    const normalizedIdentifier = String(studentId).trim().toLowerCase();

    // Check account-specific lockout
    const failureRecord = studentPinFailures.get(normalizedIdentifier);
    if (failureRecord && failureRecord.lockedUntil && failureRecord.lockedUntil > Date.now()) {
      const waitSeconds = Math.ceil((failureRecord.lockedUntil - Date.now()) / 1000);
      res.status(429).json({
        success: false,
        error: 'Too Many Requests',
        message: `Too many failed PIN attempts for account '${normalizedIdentifier}'. Access temporarily throttled. Please try again in ${waitSeconds} seconds, or contact your parent or teacher.`,
      });
      return;
    }

    const student = await db.studentProfile.findFirst({
      where: {
        OR: [
          { id: studentId },
          { name: { equals: studentId } },
          { user: { username: studentId } },
        ],
      },
      include: { user: true },
    });

    const isPinValid = student ? await verifyPin(String(pin).trim(), student.parentPin) : false;

    if (!student || !isPinValid) {
      const currentCount = (failureRecord?.count || 0) + 1;
      const isLocked = currentCount >= 5;
      studentPinFailures.set(normalizedIdentifier, {
        count: currentCount,
        lastFailureAt: Date.now(),
        lockedUntil: isLocked ? Date.now() + 5 * 60 * 1000 : undefined,
      });

      res.status(401).json({
        success: false,
        error: 'Invalid student identifier or security PIN.',
        attemptsRemaining: Math.max(0, 5 - currentCount),
      });
      return;
    }

    // Success: Clear failure counter for this student
    studentPinFailures.delete(normalizedIdentifier);

    // Auto-upgrade legacy plaintext PIN to secret-assisted bcrypt hash if needed
    if (!student.parentPin.startsWith('$2')) {
      const secureHashedPin = await hashPin(String(pin).trim());
      await db.studentProfile.update({
        where: { id: student.id },
        data: { parentPin: secureHashedPin },
      });
    }

    if (process.env.NODE_ENV === 'production' && pin === '1234') {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'Default development PIN 1234 cannot be used in production. A customized PIN is required.',
      });
      return;
    }

    const payload = {
      userId: student.userId,
      username: student.user.username,
      role: 'student' as const,
      name: student.name,
      studentId: student.id,
    };

    const token = generateSessionToken(payload);
    await recordDatabaseSession(student.userId, token, req.ip, req.headers['user-agent']);

    res.cookie('lumina_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    const csrfToken = generateCsrfToken();
    res.cookie('lumina_csrf', csrfToken, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      message: `Welcome back, ${student.name}!`,
      user: payload,
      token,
      csrfToken,
    });
  } catch (err: any) {
    console.error('[Student PIN Login Error]:', err);
    res.status(500).json({ success: false, error: 'Student login error.' });
  }
});

// POST /api/auth/logout - Invalidate active session and clear cookies
authRouter.post('/logout', authenticateUser, async (req: Request, res: Response) => {
  try {
    if (req.sessionToken) {
      await revokeDatabaseSession(req.sessionToken);
    }

    await recordAuditEvent({
      actorUserId: req.user?.userId,
      actorRole: req.user?.role || 'unknown',
      action: 'USER_LOGOUT',
      resource: '/api/auth/logout',
      details: { username: req.user?.username },
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    res.clearCookie('lumina_session');
    res.clearCookie('lumina_csrf');

    res.json({
      success: true,
      message: 'Successfully logged out and session revoked.',
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/auth/me - Retrieve current session profile and scoped authorized resources
authRouter.get('/me', authenticateUser, async (req: Request, res: Response) => {
  try {
    const user = await db.user.findUnique({
      where: { id: req.user!.userId },
      include: {
        studentProfile: true,
        parentChildren: {
          where: { verified: true },
          include: { student: true },
        },
        teacherClasses: true,
      },
    });

    if (!user) {
      res.status(404).json({ success: false, error: 'User profile not found.' });
      return;
    }

    // Scoped payload based on user role
    const responsePayload: any = {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
      email: user.email,
    };

    if (user.role === 'student' && user.studentProfile) {
      responsePayload.studentProfile = user.studentProfile;
    } else if (user.role === 'parent') {
      responsePayload.linkedChildren = user.parentChildren.map((pc) => pc.student);
    } else if (user.role === 'instructor') {
      responsePayload.assignedClasses = user.teacherClasses;
    }

    let csrfToken = req.cookies?.lumina_csrf;
    if (!csrfToken) {
      csrfToken = generateCsrfToken();
      res.cookie('lumina_csrf', csrfToken, {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000,
      });
    }

    res.json({
      success: true,
      user: responsePayload,
      csrfToken,
    });
  } catch (err: any) {
    console.error('[Auth Me Error]:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve profile.' });
  }
});

// POST /api/auth/link-child - Verified Parent linking a child with documented parental consent
authRouter.post('/link-child', authenticateUser, requireRole(['parent', 'admin']), csrfProtection, async (req: Request, res: Response) => {
  try {
    const {
      studentId,
      relationshipType = 'parent',
      consentAcknowledged,
      verificationPin,
      consentMethod = 'PROTOTYPE_SIMULATION',
      consentDocumentRef,
    } = req.body;

    if (!studentId || !consentAcknowledged) {
      res.status(400).json({
        success: false,
        error: 'Student identifier and parental consent acknowledgment are required.',
      });
      return;
    }

    if (req.user!.role !== 'admin' && !verificationPin) {
      res.status(400).json({
        success: false,
        error: 'Student verification PIN is required to establish a verified parental link.',
      });
      return;
    }

    // In production, enforce formal Verified Parental Consent (VPC) workflow
    if (process.env.NODE_ENV === 'production' && req.user!.role !== 'admin') {
      const allowedProductionConsentMethods = [
        'SCHOOL_DISTRICT_AUTHORIZATION',
        'SIGNED_CONSENT_FORM',
        'CREDIT_CARD_MICROAUTH',
      ];

      if (!allowedProductionConsentMethods.includes(consentMethod)) {
        res.status(422).json({
          success: false,
          error: 'Unverified Parental Consent',
          message:
            'Under FTC COPPA regulations (16 CFR § 312.5), a student PIN alone does not constitute legally Verified Parental Consent in production. Please provide an approved consent verification method (SCHOOL_DISTRICT_AUTHORIZATION, SIGNED_CONSENT_FORM, or CREDIT_CARD_MICROAUTH) with a valid consentDocumentRef.',
        });
        return;
      }

      if (!consentDocumentRef || consentDocumentRef.trim().length < 4) {
        res.status(400).json({
          success: false,
          error: 'Missing Consent Document Reference',
          message:
            'A valid consent verification document reference or authorization code is required for Verified Parental Consent.',
        });
        return;
      }
    }

    const student = await db.studentProfile.findUnique({
      where: { id: studentId },
    });

    if (!student) {
      res.status(404).json({
        success: false,
        error: `Student profile '${studentId}' not found.`,
      });
      return;
    }

    // Require matching student PIN for non-admin accounts
    if (req.user!.role !== 'admin' && student.parentPin) {
      const pinMatches = await verifyPin(String(verificationPin).trim(), student.parentPin);
      if (!pinMatches) {
        res.status(403).json({
          success: false,
          error: 'Forbidden',
          message: 'Invalid student verification PIN. Parent-child linking unauthorized.',
        });
        return;
      }
    }

    const isPrototype =
      process.env.NODE_ENV !== 'production' &&
      (!consentMethod || consentMethod === 'PROTOTYPE_SIMULATION');

    // Upsert verified parent-child link
    const relation = await db.parentChildRelation.upsert({
      where: {
        parentId_studentId: {
          parentId: req.user!.userId,
          studentId: student.id,
        },
      },
      update: {
        verified: true,
        relationshipType,
        consentGivenAt: new Date(),
      },
      create: {
        parentId: req.user!.userId,
        studentId: student.id,
        relationshipType,
        verified: true,
        consentGivenAt: new Date(),
      },
    });

    // Record parental consent
    await db.parentalConsent.create({
      data: {
        parentUserId: req.user!.userId,
        studentId: student.id,
        consentType: isPrototype
          ? 'COPPA_PROTOTYPE_DEVELOPMENT_CONSENT'
          : 'COPPA_VERIFIED_PARENTAL_CONSENT',
        ipAddress: req.ip || null,
        status: isPrototype ? 'PROTOTYPE_VERIFIED' : 'VERIFIED',
      },
    });

    // Audit log
    await recordAuditEvent({
      actorUserId: req.user!.userId,
      actorRole: req.user!.role,
      action: 'CHILD_LINKED',
      resource: `/students/${student.id}`,
      details: {
        studentId: student.id,
        studentName: student.name,
        relationshipType,
        consentMethod,
        isPrototype,
        consentDocumentRef: consentDocumentRef || null,
      },
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    res.json({
      success: true,
      message: `Successfully linked ${student.name} to parent account.`,
      relation,
      consentStatus: isPrototype ? 'PROTOTYPE_VERIFIED' : 'VERIFIED',
      prototypeNotice: isPrototype
        ? '⚠️ DEVELOPMENT PROTOTYPE: Parent-child linking was completed using student PIN simulation for local development. Under FTC COPPA regulations (16 CFR § 312.5), a student PIN alone is not legally recognized Verified Parental Consent (VPC). Production deployment requires formal VPC via school district authorization, signed consent form, or payment verification.'
        : undefined,
    });
  } catch (err: any) {
    console.error('[Link Child Error]:', err);
    res.status(500).json({ success: false, error: 'Failed to link child.' });
  }
});

// POST /api/auth/student-account - Authorized parent or administrator creates a student profile
authRouter.post(
  '/student-account',
  authenticateUser,
  requireRole(['parent', 'admin']),
  csrfProtection,
  async (req: Request, res: Response) => {
    try {
      const {
        username,
        name,
        pin,
        gradeLevel = 'grade-4',
        className,
        boardCode = 'CBSE',
        academicStream,
      } = req.body;

      if (!username || !name || !pin) {
        res.status(400).json({
          success: false,
          error: 'Username, name, and 4-digit PIN are required.',
        });
        return;
      }

      const cleanPin = String(pin).trim();
      if (!/^\d{4}$/.test(cleanPin)) {
        res.status(400).json({
          success: false,
          error: 'Student PIN must be exactly 4 numeric digits (0000-9999).',
        });
        return;
      }

      const standardGrade = getStandardGrade(gradeLevel);
      const cleanUsername = String(username).trim().toLowerCase();

      // Check username collision
      const existingUser = await db.user.findUnique({
        where: { username: cleanUsername },
      });
      if (existingUser) {
        res.status(409).json({
          success: false,
          error: `Username '${cleanUsername}' is already taken. Please choose another learner code.`,
        });
        return;
      }

      const dummyPasswordHash = await hashPassword(`StudentSecure${cleanUsername}!`);
      const hashedPin = await hashPin(cleanPin);

      const user = await db.user.create({
        data: {
          username: cleanUsername,
          name: String(name).trim(),
          role: 'student',
          passwordHash: dummyPasswordHash,
        },
      });

      const assignedClassName =
        className || `Class ${standardGrade.replace('grade-', '').toUpperCase()} - Section A`;

      const student = await db.studentProfile.create({
        data: {
          userId: user.id,
          name: String(name).trim(),
          gradeLevel: standardGrade,
          className: assignedClassName,
          boardCode: ['CBSE', 'NCERT', 'EYFS', 'TS_SSC', 'ICSE'].includes(boardCode) ? boardCode : 'CBSE',
          academicStream: academicStream || null,
          parentPin: hashedPin,
          stars: 100,
          level: 1,
        },
      });

      // Enroll into active class section
      await db.classEnrollment.create({
        data: {
          studentId: student.id,
          className: assignedClassName,
          status: 'active',
        },
      });

      // If created by a parent, automatically link the child to this parent with verified consent
      if (req.user!.role === 'parent') {
        await db.parentChildRelation.create({
          data: {
            parentId: req.user!.userId,
            studentId: student.id,
            relationshipType: 'parent',
            verified: true,
            consentGivenAt: new Date(),
          },
        });

        await db.parentalConsent.create({
          data: {
            parentUserId: req.user!.userId,
            studentId: student.id,
            consentType: 'COPPA_VERIFIED_PARENTAL_CONSENT',
            status: 'VERIFIED',
          },
        });
      }

      // Record audit log without recording the PIN
      await recordAuditEvent({
        actorUserId: req.user!.userId,
        actorRole: req.user!.role,
        action: 'STUDENT_PROVISIONED',
        resource: `/students/${student.id}`,
        details: {
          studentId: student.id,
          username: cleanUsername,
          gradeLevel: standardGrade,
          className: assignedClassName,
          provisionedBy: req.user!.role,
        },
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      });

      res.status(201).json({
        success: true,
        message: `Learner profile for ${name} created successfully.`,
        student: {
          id: student.id,
          username: cleanUsername,
          name: student.name,
          gradeLevel: student.gradeLevel,
          className: student.className,
          boardCode: student.boardCode,
        },
        studentId: student.id,
        gradeLevel: student.gradeLevel,
      });
    } catch (err: any) {
      console.error('[Student Account Provisioning Error]:', err);
      res.status(500).json({ success: false, error: 'Failed to create student account.' });
    }
  }
);

// POST /api/auth/reset-pin - Authorized parent, teacher, or admin resets student PIN
authRouter.post(
  '/reset-pin',
  authenticateUser,
  csrfProtection,
  async (req: Request, res: Response) => {
    try {
      const { studentId, newPin } = req.body;

      if (!studentId || !newPin) {
        res.status(400).json({
          success: false,
          error: 'studentId and newPin are required.',
        });
        return;
      }

      const cleanPin = String(newPin).trim();
      if (!/^\d{4}$/.test(cleanPin)) {
        res.status(400).json({
          success: false,
          error: 'New PIN must be exactly 4 numeric digits (0000-9999).',
        });
        return;
      }

      const student = await db.studentProfile.findUnique({
        where: { id: studentId },
        include: { user: true },
      });

      if (!student) {
        res.status(404).json({
          success: false,
          error: `Student profile '${studentId}' not found.`,
        });
        return;
      }

      // Authorization guard: Admin, or Parent for verified linked child, or Teacher for assigned class
      const isAllowed = await canAccessStudent(req.user!, student.id);
      if (!isAllowed) {
        res.status(403).json({
          success: false,
          error: 'Forbidden',
          message: 'You are not authorized to reset the PIN for this learner.',
        });
        return;
      }

      // Hash PIN using server-secret assisted hashing
      const hashedPin = await hashPin(cleanPin);
      await db.studentProfile.update({
        where: { id: student.id },
        data: { parentPin: hashedPin },
      });

      // Clear any lockout record
      studentPinFailures.delete(student.user.username.toLowerCase());
      studentPinFailures.delete(student.id);

      // Invalidate existing sessions for this student after credential change
      await revokeAllUserSessions(student.userId);

      // Audit log without exposing the PIN
      await recordAuditEvent({
        actorUserId: req.user!.userId,
        actorRole: req.user!.role,
        action: 'STUDENT_PIN_RESET',
        resource: `/students/${student.id}`,
        details: {
          studentId: student.id,
          studentName: student.name,
          resetByRole: req.user!.role,
        },
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      });

      res.json({
        success: true,
        message: `Security PIN for ${student.name} was successfully reset, and active sessions have been invalidated.`,
      });
    } catch (err: any) {
      console.error('[PIN Reset Error]:', err);
      res.status(500).json({ success: false, error: 'Failed to reset student PIN.' });
    }
  }
);

// POST /api/auth/update-student-class - Authorized parent or administrator updates student class enrollment
authRouter.post(
  '/update-student-class',
  authenticateUser,
  csrfProtection,
  async (req: Request, res: Response) => {
    try {
      const { studentId, gradeLevel, className, academicStream, boardCode } = req.body;

      if (!studentId || !gradeLevel) {
        res.status(400).json({
          success: false,
          error: 'studentId and gradeLevel are required.',
        });
        return;
      }

      const standardGrade = getStandardGrade(gradeLevel);
      const student = await db.studentProfile.findUnique({
        where: { id: studentId },
      });

      if (!student) {
        res.status(404).json({
          success: false,
          error: `Student profile '${studentId}' not found.`,
        });
        return;
      }

      // Only Admin or verified Parent can change enrollment
      if (req.user!.role !== 'admin') {
        const isLinkedParent = await canAccessStudent(req.user!, student.id);
        if (!isLinkedParent) {
          res.status(403).json({
            success: false,
            error: 'Forbidden',
            message: 'Only authorized parents or school administrators can update a student class enrollment.',
          });
          return;
        }
      }

      const updatedClass = className || student.className;
      const updateData: any = {
        gradeLevel: standardGrade,
        className: updatedClass,
        academicStream: academicStream || student.academicStream,
      };

      if (boardCode && ['CBSE', 'NCERT', 'EYFS', 'TS_SSC', 'ICSE'].includes(boardCode)) {
        updateData.boardCode = boardCode;
      }

      await db.studentProfile.update({
        where: { id: student.id },
        data: updateData,
      });

      // Update or create enrollment
      await db.classEnrollment.upsert({
        where: {
          studentId_className: {
            studentId: student.id,
            className: updatedClass,
          },
        },
        update: { status: 'active' },
        create: {
          studentId: student.id,
          className: updatedClass,
          status: 'active',
        },
      });

      await recordAuditEvent({
        actorUserId: req.user!.userId,
        actorRole: req.user!.role,
        action: 'STUDENT_CLASS_UPDATED',
        resource: `/students/${student.id}`,
        details: {
          studentId: student.id,
          previousGrade: student.gradeLevel,
          newGrade: standardGrade,
          className: updatedClass,
        },
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      });

      res.json({
        success: true,
        message: `Class enrollment updated to ${standardGrade} for ${student.name}.`,
        studentId: student.id,
        gradeLevel: standardGrade,
        className: updatedClass,
      });
    } catch (err: any) {
      console.error('[Update Class Error]:', err);
      res.status(500).json({ success: false, error: 'Failed to update student class.' });
    }
  }
);

// GET /api/auth/teacher-classes - Teacher retrieves assigned classes and authorized student roster
authRouter.get(
  '/teacher-classes',
  authenticateUser,
  requireRole(['instructor', 'admin']),
  async (req: Request, res: Response) => {
    try {
      let teacherClasses: any[] = [];
      if (req.user!.role === 'instructor') {
        teacherClasses = await db.teacherClass.findMany({
          where: { teacherId: req.user!.userId },
        });
      } else {
        teacherClasses = await db.teacherClass.findMany();
      }

      const classNames = teacherClasses.map((c) => c.className);
      const enrollments = await db.classEnrollment.findMany({
        where: { className: { in: classNames }, status: 'active' },
        include: { student: true },
      });

      const enrolledStudents = enrollments.map((e) => e.student);

      res.json({
        success: true,
        classes: teacherClasses,
        students: enrolledStudents,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

// GET /api/auth/admin-users - Administrator retrieves global users, learners, and class assignments
authRouter.get(
  '/admin-users',
  authenticateUser,
  requireRole(['admin']),
  async (_req: Request, res: Response) => {
    try {
      const [users, students, teacherClasses] = await Promise.all([
        db.user.findMany({
          select: {
            id: true,
            username: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
        }),
        db.studentProfile.findMany({
          include: {
            user: { select: { username: true } },
            enrollments: true,
          },
          orderBy: { name: 'asc' },
        }),
        db.teacherClass.findMany({
          include: { teacher: { select: { name: true, username: true } } },
        }),
      ]);

      res.json({
        success: true,
        users,
        students,
        teacherClasses,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

// POST /api/auth/provision-teacher - Administrator provisions a teacher account with class assignment
authRouter.post(
  '/provision-teacher',
  authenticateUser,
  requireRole(['admin']),
  csrfProtection,
  async (req: Request, res: Response) => {
    try {
      const { username, name, email, password, assignedClass, className, gradeLevel = 'grade-4' } = req.body;
      const targetClassName = String(assignedClass || className || '').trim();

      if (!username || !name || !password) {
        res.status(400).json({
          success: false,
          error: 'Username, name, and password are required.',
        });
        return;
      }

      const cleanUsername = String(username).trim().toLowerCase();
      const existing = await db.user.findUnique({
        where: { username: cleanUsername },
      });
      if (existing) {
        res.status(409).json({
          success: false,
          error: `Username '${cleanUsername}' is already in use.`,
        });
        return;
      }

      const passwordHash = await hashPassword(password);
      const user = await db.user.create({
        data: {
          username: cleanUsername,
          name: String(name).trim(),
          email: email || `${cleanUsername}@luminalearn.org`,
          role: 'instructor',
          passwordHash,
        },
      });

      const standardGrade = getStandardGrade(gradeLevel);
      const effectiveClassName =
        targetClassName || `Class ${standardGrade.replace('grade-', '').toUpperCase()} - Section A`;

      await db.teacherClass.create({
        data: {
          teacherId: user.id,
          className: effectiveClassName,
          gradeLevel: standardGrade,
          subject: 'all',
          academicYear: '2026-2027',
        },
      });

      await recordAuditEvent({
        actorUserId: req.user!.userId,
        actorRole: req.user!.role,
        action: 'TEACHER_PROVISIONED',
        resource: `/users/${user.id}`,
        details: {
          teacherId: user.id,
          username: cleanUsername,
          assignedClass: effectiveClassName,
          gradeLevel: standardGrade,
        },
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      });

      res.status(201).json({
        success: true,
        message: `Teacher account for ${name} successfully provisioned and assigned to ${effectiveClassName}.`,
        user: {
          id: user.id,
          username: cleanUsername,
          name: user.name,
          role: user.role,
        },
        assignedClass: effectiveClassName,
        gradeLevel: standardGrade,
      });
    } catch (err: any) {
      console.error('[Teacher Provisioning Error]:', err);
      res.status(500).json({ success: false, error: 'Failed to provision teacher account.' });
    }
  }
);

