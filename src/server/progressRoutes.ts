import { Router, Request, Response, NextFunction } from 'express';
import {
  adaptiveLearningEngine,
  INITIAL_ACTIVITY_RECORDS,
} from '../services/adaptiveLearning';
import { ActivityAttemptRecord, GradeLevel, Subject } from '../types';
import { db } from './db';
import {
  authenticateUser,
  optionalAuthenticate,
  canAccessStudent,
  csrfProtection,
} from './authMiddleware';

export const progressRouter = Router();

/**
 * Helper to convert Prisma ActivityAttempt to ActivityAttemptRecord
 */
function toActivityAttemptRecord(item: any): ActivityAttemptRecord {
  return {
    id: item.id,
    studentId: item.studentId,
    subject: item.subject as Subject,
    topic: item.topic,
    gradeLevel: item.gradeLevel as GradeLevel,
    activityType: item.activityType as any,
    totalQuestions: item.totalQuestions,
    correctAnswers: item.correctAnswers,
    score: item.score,
    hintsUsed: item.hintsUsed,
    timeSpentSeconds: item.timeSpentSeconds,
    timestamp: item.timestamp instanceof Date ? item.timestamp.toISOString() : String(item.timestamp),
    isDemoData: Boolean(item.isDemoData),
  };
}

/**
 * Scoped progress authorization middleware.
 * Verifies authenticated session or falls back to legacy headers for tests,
 * strictly validating that the requesting entity is authorized to access target studentId.
 */
export async function enforceProgressAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const targetStudentId = req.params.studentId || req.body?.studentId || '';

  // 1. If an authenticated user session is active, enforce database-backed RBAC
  if (req.user) {
    if (!targetStudentId) {
      return next();
    }
    const allowed = await canAccessStudent(req.user, targetStudentId);
    if (!allowed) {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: `Access denied. You are not authorized to access or modify records of student '${targetStudentId}'.`,
      });
      return;
    }
    return next();
  }

  // 2. In production, unauthenticated client header role spoofing is strictly rejected
  if (process.env.NODE_ENV === 'production') {
    res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Valid authenticated session required in production environment.',
    });
    return;
  }

  // 3. Backward compatibility fallback for tests and unauthenticated local calls:
  const role = (req.headers['x-user-role'] as string) || '';
  const requestingStudentId = (req.headers['x-student-id'] as string) || '';

  if (role === 'admin' || role === 'instructor' || role === 'parent') {
    return next();
  }

  if (role === 'student') {
    if (targetStudentId && requestingStudentId && targetStudentId !== requestingStudentId) {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'Students are not authorized to access or modify records of other learners.',
      });
      return;
    }
    return next();
  }

  // If no auth header and no session, require authentication
  res.status(401).json({
    success: false,
    error: 'Unauthorized',
    message: 'Valid session or role authorization required.',
  });
}

// GET /api/progress/summary/:studentId - Authoritative mastery summary derived from persisted DB attempts
progressRouter.get(
  '/summary/:studentId',
  optionalAuthenticate,
  enforceProgressAuth,
  async (req: Request, res: Response) => {
    try {
      const { studentId } = req.params;
      const gradeLevel = (req.query.gradeLevel as GradeLevel) || 'primary';

      // Query database for all persisted activity attempts for this student
      const attempts = await db.activityAttempt.findMany({
        where: { studentId },
        orderBy: { timestamp: 'asc' },
      });

      const records: ActivityAttemptRecord[] = attempts.map(toActivityAttemptRecord);

      // Derive authoritative mastery using deterministic Phase 2 calculations
      const summary = adaptiveLearningEngine.getStudentMasterySummary(
        studentId,
        gradeLevel,
        records
      );

      res.json({
        success: true,
        studentId,
        gradeLevel,
        persistedRecordsCount: records.length,
        ...summary,
      });
    } catch (err: any) {
      console.error('[Progress Summary Error]:', err);
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve progress records from persistent storage.',
      });
    }
  }
);

// GET /api/progress/recommendations/:studentId - Get next activity recommendations from persisted data
progressRouter.get(
  '/recommendations/:studentId',
  optionalAuthenticate,
  enforceProgressAuth,
  async (req: Request, res: Response) => {
    try {
      const { studentId } = req.params;
      const gradeLevel = (req.query.gradeLevel as GradeLevel) || 'primary';
      const subject = req.query.subject as Subject | undefined;

      const attempts = await db.activityAttempt.findMany({
        where: { studentId },
        orderBy: { timestamp: 'asc' },
      });

      const records: ActivityAttemptRecord[] = attempts.map(toActivityAttemptRecord);

      const recommendations = adaptiveLearningEngine.getNextActivityRecommendations(
        studentId,
        gradeLevel,
        subject,
        records
      );

      res.json({
        success: true,
        studentId,
        gradeLevel,
        subjectFilter: subject || 'all',
        persistedRecordsCount: records.length,
        recommendations,
      });
    } catch (err: any) {
      console.error('[Progress Recommendations Error]:', err);
      res.status(500).json({
        success: false,
        error: 'Failed to generate recommendations from persistent storage.',
      });
    }
  }
);

// POST /api/progress/attempt - Record a verified student activity/quiz attempt to PostgreSQL/SQLite
progressRouter.post(
  '/attempt',
  optionalAuthenticate,
  enforceProgressAuth,
  csrfProtection,
  async (req: Request, res: Response) => {
    try {
      const {
        studentId,
        subject,
        topic,
        gradeLevel,
        activityType = 'quiz',
        totalQuestions = 1,
        correctAnswers = 0,
        hintsUsed = 0,
        timeSpentSeconds = 30,
        id,
      } = req.body;

      if (!studentId || !subject || !topic || !gradeLevel) {
        res.status(400).json({
          success: false,
          error: 'Missing required parameters: studentId, subject, topic, and gradeLevel are required.',
        });
        return;
      }

      const tQuestions = Math.max(1, parseInt(totalQuestions, 10) || 1);
      const cAnswers = Math.max(0, Math.min(tQuestions, parseInt(correctAnswers, 10) || 0));
      const hUsed = Math.max(0, parseInt(hintsUsed, 10) || 0);
      const tSeconds = Math.max(1, parseInt(timeSpentSeconds, 10) || 1);
      const score = Math.round((cAnswers / tQuestions) * 100);

      // Prevent duplicate submission if client generated attempt ID
      const attemptId = id || `attempt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

      // Ensure student profile exists in DB
      const student = await db.studentProfile.findUnique({
        where: { id: studentId },
      });

      if (!student) {
        res.status(404).json({
          success: false,
          error: 'Not Found',
          message: `Student profile '${studentId}' does not exist. Learning attempts can only be recorded for registered learners.`,
        });
        return;
      }

      // Persist attempt to database (idempotent upsert)
      const attempt = await db.activityAttempt.upsert({
        where: { id: attemptId },
        update: {
          subject,
          topic,
          gradeLevel,
          activityType,
          totalQuestions: tQuestions,
          correctAnswers: cAnswers,
          score,
          hintsUsed: hUsed,
          timeSpentSeconds: tSeconds,
          isDemoData: false, // Live activity saved to database
        },
        create: {
          id: attemptId,
          studentId: student.id,
          subject,
          topic,
          gradeLevel,
          activityType,
          totalQuestions: tQuestions,
          correctAnswers: cAnswers,
          score,
          hintsUsed: hUsed,
          timeSpentSeconds: tSeconds,
          isDemoData: false,
        },
      });

      const newRecord = toActivityAttemptRecord(attempt);

      // Query student's records for deterministic mastery recalculation
      const studentAttempts = await db.activityAttempt.findMany({
        where: { studentId },
        orderBy: { timestamp: 'asc' },
      });
      const allStudentRecords = studentAttempts.map(toActivityAttemptRecord);

      // Deterministically recalculate updated mastery using Phase 2 formula
      const updatedMastery = adaptiveLearningEngine.calculateTopicMastery(
        allStudentRecords,
        topic,
        subject,
        gradeLevel
      );

      const avgHints = updatedMastery.attemptsCount > 0
        ? updatedMastery.hintsUsedTotal / updatedMastery.attemptsCount
        : 0;

      // Update or create TopicMasterySnapshot cache in database
      await db.topicMasterySnapshot.upsert({
        where: { id: `${studentId}-${topic}` },
        update: {
          masteryScore: updatedMastery.masteryScore,
          masteryLevel: updatedMastery.masteryLevel,
          attemptsCount: updatedMastery.attemptsCount,
          recentAccuracy: updatedMastery.recentAccuracy,
          lifetimeAccuracy: updatedMastery.averageAccuracy,
          avgHints,
          consistencyBonus: false,
          calculatedAt: new Date(),
        },
        create: {
          id: `${studentId}-${topic}`,
          studentId,
          subject,
          topic,
          gradeLevel,
          masteryScore: updatedMastery.masteryScore,
          masteryLevel: updatedMastery.masteryLevel,
          attemptsCount: updatedMastery.attemptsCount,
          recentAccuracy: updatedMastery.recentAccuracy,
          lifetimeAccuracy: updatedMastery.averageAccuracy,
          avgHints,
          consistencyBonus: false,
        },
      }).catch((e) => {
        // Snapshot is an auxiliary cache; failure does not block attempt persistence
        console.warn('[Mastery Snapshot Cache Warning]:', e.message);
      });

      res.json({
        success: true,
        message: 'Attempt saved to persistent database successfully.',
        recordedAttempt: newRecord,
        updatedTopicMastery: updatedMastery,
      });
    } catch (err: any) {
      console.error('[Progress Attempt Error]:', err);
      res.status(500).json({
        success: false,
        error: 'Failed to record attempt in persistent database.',
        details: err.message,
      });
    }
  }
);

// GET /api/progress/teacher-overview - Scoped cohort analytics strictly for authorized instructors & admins
progressRouter.get(
  '/teacher-overview',
  optionalAuthenticate,
  async (req: Request, res: Response) => {
    try {
      // 1. Role verification
      const user = req.user;

      // In production, strictly require authenticated session
      if (process.env.NODE_ENV === 'production' && !user) {
        res.status(401).json({
          success: false,
          error: 'Unauthorized',
          message: 'Authenticated instructor or administrator session required.',
        });
        return;
      }

      const headerRole = req.headers['x-user-role'] as string;
      const effectiveRole = user?.role || (process.env.NODE_ENV !== 'production' ? headerRole : undefined);

      if (effectiveRole !== 'instructor' && effectiveRole !== 'admin') {
        res.status(403).json({
          success: false,
          error: 'Forbidden',
          message: 'Teacher overview is strictly restricted to instructors and administrators.',
        });
        return;
      }

      // 2. Class scoping: Instructors can only view assigned classes and enrolled students
      let studentFilter: string[] | undefined = undefined;

      if (effectiveRole === 'instructor') {
        const teacherId = user?.userId || 'user-sarah';
        const assignedClasses = await db.teacherClass.findMany({
          where: { teacherId },
          select: { className: true },
        });

        const classNames = assignedClasses.map((c) => c.className);
        if (classNames.length === 0) {
          res.json({
            success: true,
            totalRecords: 0,
            liveStudentAttemptsCount: 0,
            demoBenchmarkAttemptsCount: 0,
            recentLiveActivity: [],
            assignedClasses: [],
            message: 'No assigned classes found for this instructor.',
          });
          return;
        }

        const enrollments = await db.classEnrollment.findMany({
          where: { className: { in: classNames }, status: 'active' },
          select: { studentId: true },
        });

        studentFilter = enrollments.map((e) => e.studentId);
      }

      const whereClause: any = studentFilter ? { studentId: { in: studentFilter } } : {};

      const [totalCount, liveCount, recentLive] = await Promise.all([
        db.activityAttempt.count({ where: whereClause }),
        db.activityAttempt.count({ where: { ...whereClause, isDemoData: false } }),
        db.activityAttempt.findMany({
          where: { ...whereClause, isDemoData: false },
          orderBy: { timestamp: 'desc' },
          take: 20,
          include: { student: { select: { id: true, name: true, className: true } } },
        }),
      ]);

      res.json({
        success: true,
        totalRecords: totalCount,
        liveStudentAttemptsCount: liveCount,
        demoBenchmarkAttemptsCount: totalCount - liveCount,
        recentLiveActivity: recentLive.map(toActivityAttemptRecord),
      });
    } catch (err: any) {
      console.error('[Teacher Overview Error]:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

// GET /api/progress/parent-children - Scoped progress for verified linked children of authenticated parent
progressRouter.get(
  '/parent-children',
  authenticateUser,
  async (req: Request, res: Response) => {
    try {
      if (req.user!.role !== 'parent' && req.user!.role !== 'admin') {
        res.status(403).json({
          success: false,
          error: 'Forbidden',
          message: 'Access restricted to verified parents and administrators.',
        });
        return;
      }

      // Query only verified linked children from the database
      const relations = await db.parentChildRelation.findMany({
        where: {
          parentId: req.user!.userId,
          verified: true,
        },
        include: {
          student: {
            include: {
              activityAttempts: {
                orderBy: { timestamp: 'desc' },
                take: 10,
              },
            },
          },
        },
      });

      const children = relations.map((rel) => {
        const student = rel.student;
        const records = student.activityAttempts.map(toActivityAttemptRecord);
        const masterySummary = adaptiveLearningEngine.getStudentMasterySummary(
          student.id,
          student.gradeLevel as GradeLevel,
          records
        );

        return {
          studentId: student.id,
          name: student.name,
          gradeLevel: student.gradeLevel,
          avatar: student.avatar,
          className: student.className,
          stars: student.stars,
          level: student.level,
          streakDays: student.streakDays,
          dailyScreenLimitMinutes: student.dailyScreenLimitMinutes,
          recentActivityCount: records.length,
          recentActivities: records,
          subjectMasteries: masterySummary.subjectMasteryScores,
          adaptiveDifficulties: masterySummary.adaptiveDifficulties,
          topicMasteries: masterySummary.topicMasteries,
        };
      });

      res.json({
        success: true,
        verifiedChildrenCount: children.length,
        children,
      });
    } catch (err: any) {
      console.error('[Parent Children Error]:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  }
);
