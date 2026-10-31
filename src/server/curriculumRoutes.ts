import { Router, Request, Response } from 'express';
import { db } from './db';
import {
  authenticateUser,
  optionalAuthenticate,
  canAccessStudent,
  csrfProtection,
} from './authMiddleware';
import { ALL_GRADE_LEVELS, getStandardGrade, getDevelopmentalBand } from '../utils/curriculumUtils';
import { adaptiveLearningEngine } from '../services/adaptiveLearning';
import { Subject, GradeLevel } from '../types';
import { OFFICIAL_CURRICULUM_REGISTRY } from '../../prisma/curriculum/curriculumRegistry';

export const curriculumRouter = Router();

/**
 * GET /api/curriculum/audit
 * Retrieve official board audit records, verified syllabus sources,
 * examination structures, and curriculum gap analysis
 */
curriculumRouter.get('/audit', (_req: Request, res: Response) => {
  res.json({
    success: true,
    academicYear: '2026-2027',
    registry: OFFICIAL_CURRICULUM_REGISTRY,
  });
});

/**
 * GET /api/curriculum/boards
 * Retrieve list of registered curriculum boards (CBSE, NCERT, EYFS, TS_SSC, ICSE)
 */
curriculumRouter.get('/boards', async (_req: Request, res: Response) => {
  try {
    const boards = await db.curriculumBoard.findMany({
      include: {
        versions: {
          where: { isCurrent: true },
          select: { id: true, versionCode: true, title: true, academicYear: true },
        },
        _count: {
          select: { subjects: true },
        },
      },
      orderBy: { code: 'asc' },
    });
    res.json({ success: true, boards });
  } catch (err: any) {
    console.error('[Curriculum Boards Error]:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve curriculum boards.' });
  }
});

/**
 * GET /api/curriculum/grades
 * Retrieve all standardized grade levels from Pre-K to Grade 12
 */
curriculumRouter.get('/grades', (_req: Request, res: Response) => {
  res.json({
    success: true,
    grades: ALL_GRADE_LEVELS,
  });
});

/**
 * GET /api/curriculum/subjects
 * Retrieve subjects available for a specific grade level, board, and optional academic stream
 */
curriculumRouter.get('/subjects', async (req: Request, res: Response) => {
  try {
    const rawGrade = (req.query.gradeLevel as string) || 'grade-4';
    const standardGrade = getStandardGrade(rawGrade);
    const boardCode = (req.query.boardCode as string) || 'CBSE';
    const stream = req.query.stream as string | undefined;

    const whereClause: any = {
      gradeLevel: standardGrade,
    };

    if (['CBSE', 'NCERT'].includes(boardCode)) {
      whereClause.board = { code: { in: ['CBSE', 'NCERT'] } };
    } else {
      whereClause.board = { code: boardCode };
    }

    if (stream) {
      whereClause.OR = [{ stream: null }, { stream: 'general' }, { stream }];
    }

    const subjects = await db.curriculumSubject.findMany({
      where: whereClause,
      include: {
        board: { select: { code: true, name: true } },
        _count: { select: { chapters: true } },
      },
      orderBy: { name: 'asc' },
    });

    res.json({
      success: true,
      gradeLevel: standardGrade,
      boardCode,
      stream: stream || 'general',
      subjects,
    });
  } catch (err: any) {
    console.error('[Curriculum Subjects Error]:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve curriculum subjects.' });
  }
});

/**
 * GET /api/curriculum/chapters
 * Retrieve units and chapters with verified textbook provenance and board isolation
 */
curriculumRouter.get('/chapters', async (req: Request, res: Response) => {
  try {
    const subjectId = req.query.subjectId as string | undefined;
    const rawGrade = req.query.gradeLevel as string | undefined;
    const subjectCode = req.query.subjectCode as string | undefined;
    const boardCode = req.query.boardCode as string | undefined;
    const stream = req.query.stream as string | undefined;

    const whereClause: any = {};

    if (subjectId) {
      whereClause.subjectId = subjectId;
    } else if (rawGrade || subjectCode || boardCode || stream) {
      whereClause.subject = {};
      if (rawGrade) {
        whereClause.subject.gradeLevel = getStandardGrade(rawGrade);
      }
      if (subjectCode) {
        whereClause.subject.code = subjectCode;
      }
      if (boardCode) {
        if (['CBSE', 'NCERT'].includes(boardCode)) {
          whereClause.subject.board = { code: { in: ['CBSE', 'NCERT'] } };
        } else {
          whereClause.subject.board = { code: boardCode };
        }
      }
      if (stream) {
        whereClause.subject.OR = [{ stream: null }, { stream: 'general' }, { stream }];
      }
    }

    const chapters = await db.curriculumChapter.findMany({
      where: whereClause,
      include: {
        subject: { select: { id: true, code: true, name: true, gradeLevel: true, stream: true } },
        version: { select: { versionCode: true, title: true, academicYear: true } },
        lessons: {
          select: {
            id: true,
            title: true,
            orderIndex: true,
            contentType: true,
            difficulty: true,
            durationMinutes: true,
            publicationStatus: true,
          },
          orderBy: { orderIndex: 'asc' },
        },
      },
      orderBy: { chapterNumber: 'asc' },
    });

    res.json({ success: true, count: chapters.length, chapters });
  } catch (err: any) {
    console.error('[Curriculum Chapters Error]:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve curriculum chapters.' });
  }
});

/**
 * GET /api/curriculum/lessons
 * Retrieve published curriculum lessons with objectives and prerequisites
 */
curriculumRouter.get('/lessons', optionalAuthenticate, async (req: Request, res: Response) => {
  try {
    const chapterId = req.query.chapterId as string | undefined;
    const rawGrade = req.query.gradeLevel as string | undefined;
    const subjectCode = req.query.subjectCode as string | undefined;
    const boardCode = req.query.boardCode as string | undefined;
    const stream = req.query.stream as string | undefined;

    const whereClause: any = {};

    // Only instructors and admins can view unpublished/draft lessons
    const isStaff = req.user?.role === 'instructor' || req.user?.role === 'admin';
    if (!isStaff) {
      whereClause.publicationStatus = 'PUBLISHED';
    }

    if (chapterId) {
      whereClause.chapterId = chapterId;
    } else if (rawGrade || subjectCode || boardCode || stream) {
      whereClause.chapter = { subject: {} };
      if (rawGrade) {
        whereClause.chapter.subject.gradeLevel = getStandardGrade(rawGrade);
      }
      if (subjectCode) {
        whereClause.chapter.subject.code = subjectCode;
      }
      if (boardCode) {
        if (['CBSE', 'NCERT'].includes(boardCode)) {
          whereClause.chapter.subject.board = { code: { in: ['CBSE', 'NCERT'] } };
        } else {
          whereClause.chapter.subject.board = { code: boardCode };
        }
      }
      if (stream) {
        whereClause.chapter.subject.OR = [{ stream: null }, { stream: 'general' }, { stream }];
      }
    }

    const lessons = await db.curriculumLesson.findMany({
      where: whereClause,
      include: {
        chapter: {
          select: {
            id: true,
            chapterNumber: true,
            title: true,
            officialReference: true,
            sourceProvenance: true,
            officialSourceUrl: true,
            syllabusVersion: true,
            verificationStatus: true,
            missingContent: true,
            subject: {
              select: {
                id: true,
                code: true,
                name: true,
                gradeLevel: true,
                board: { select: { code: true, name: true } },
              },
            },
          },
        },
        objectives: {
          select: { id: true, code: true, bloomLevel: true, description: true },
        },
      },
      orderBy: { orderIndex: 'asc' },
    });

    res.json({
      success: true,
      count: lessons.length,
      lessons: lessons.map((l) => ({
        ...l,
        prerequisites: JSON.parse(l.prerequisites || '[]'),
        learningOutcomes: JSON.parse(l.learningOutcomes || '[]'),
        practiceQuestions: JSON.parse(l.practiceQuestions || '[]'),
        assessmentQuestions: JSON.parse(l.assessmentQuestions || '[]'),
      })),
    });
  } catch (err: any) {
    console.error('[Curriculum Lessons Error]:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve curriculum lessons.' });
  }
});

/**
 * GET /api/curriculum/lessons/:lessonId
 * Retrieve detailed lesson information by stable slug identifier
 */
curriculumRouter.get('/lessons/:lessonId', optionalAuthenticate, async (req: Request, res: Response) => {
  try {
    const { lessonId } = req.params;

    const lesson = await db.curriculumLesson.findUnique({
      where: { id: lessonId },
      include: {
        chapter: {
          include: {
            subject: { include: { board: true } },
            version: true,
          },
        },
        objectives: true,
      },
    });

    if (!lesson) {
      res.status(404).json({ success: false, error: `Lesson '${lessonId}' not found.` });
      return;
    }

    // Protect draft lessons from unauthenticated / student access
    const isStaff = req.user?.role === 'instructor' || req.user?.role === 'admin';
    if (lesson.publicationStatus !== 'PUBLISHED' && !isStaff) {
      res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'This curriculum lesson is not currently published.',
      });
      return;
    }

    res.json({
      success: true,
      lesson: {
        ...lesson,
        prerequisites: JSON.parse(lesson.prerequisites || '[]'),
        learningOutcomes: JSON.parse(lesson.learningOutcomes || '[]'),
        practiceQuestions: JSON.parse(lesson.practiceQuestions || '[]'),
        assessmentQuestions: JSON.parse(lesson.assessmentQuestions || '[]'),
      },
    });
  } catch (err: any) {
    console.error('[Curriculum Lesson Detail Error]:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve lesson.' });
  }
});

/**
 * POST /api/curriculum/progress
 * Authoritative recording of student lesson completion into StudentLessonProgress & ActivityAttempt
 */
curriculumRouter.post(
  '/progress',
  optionalAuthenticate,
  csrfProtection,
  async (req: Request, res: Response) => {
    try {
      const {
        studentId,
        lessonId,
        status = 'COMPLETED',
        score = 100,
        timeSpentSeconds = 60,
        hintsUsed = 0,
        correctAnswers = 1,
        totalQuestions = 1,
      } = req.body;

      if (!studentId || !lessonId) {
        res.status(400).json({
          success: false,
          error: 'Missing required parameters: studentId and lessonId are required.',
        });
        return;
      }

      // Authorization guard: Student can only write their own progress
      if (req.user) {
        const allowed = await canAccessStudent(req.user, studentId);
        if (!allowed) {
          res.status(403).json({
            success: false,
            error: 'Forbidden',
            message: `Access denied. You cannot record progress for student '${studentId}'.`,
          });
          return;
        }
      } else if (process.env.NODE_ENV === 'production') {
        res.status(401).json({
          success: false,
          error: 'Unauthorized',
          message: 'Authenticated session required to record lesson progress.',
        });
        return;
      }

      // Verify that the lesson exists
      const lesson = await db.curriculumLesson.findUnique({
        where: { id: lessonId },
        include: {
          chapter: { include: { subject: true } },
        },
      });

      if (!lesson) {
        res.status(404).json({
          success: false,
          error: 'Not Found',
          message: `Curriculum lesson '${lessonId}' does not exist.`,
        });
        return;
      }

      // Verify student profile exists
      const student = await db.studentProfile.findUnique({
        where: { id: studentId },
      });

      if (!student) {
        res.status(404).json({
          success: false,
          error: 'Not Found',
          message: `Student profile '${studentId}' does not exist.`,
        });
        return;
      }

      const parsedScore = Math.max(0, Math.min(100, parseInt(score, 10) || 0));
      const parsedTime = Math.max(1, parseInt(timeSpentSeconds, 10) || 60);

      // Upsert StudentLessonProgress record
      const progress = await db.studentLessonProgress.upsert({
        where: {
          studentId_lessonId: { studentId, lessonId },
        },
        update: {
          status,
          score: Math.max(parsedScore, 0),
          attemptsCount: { increment: 1 },
          timeSpentSeconds: { increment: parsedTime },
          lastAttemptedAt: new Date(),
          completedAt: status === 'COMPLETED' ? new Date() : undefined,
        },
        create: {
          studentId,
          lessonId,
          status,
          score: parsedScore,
          attemptsCount: 1,
          timeSpentSeconds: parsedTime,
          lastAttemptedAt: new Date(),
          completedAt: status === 'COMPLETED' ? new Date() : null,
        },
      });

      // Also record an authoritative ActivityAttempt record linked to subject/topic
      const subjectCode = (lesson.chapter.subject.code || 'math') as Subject;
      const attemptId = `attempt-curric-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

      await db.activityAttempt.create({
        data: {
          id: attemptId,
          studentId,
          subject: subjectCode,
          topic: lesson.title,
          gradeLevel: student.gradeLevel,
          activityType: lesson.contentType === 'quiz' ? 'quiz' : 'lesson_activity',
          totalQuestions: Math.max(1, parseInt(totalQuestions, 10) || 1),
          correctAnswers: Math.max(0, parseInt(correctAnswers, 10) || 1),
          score: parsedScore,
          hintsUsed: Math.max(0, parseInt(hintsUsed, 10) || 0),
          timeSpentSeconds: parsedTime,
          isDemoData: false,
        },
      });

      res.json({
        success: true,
        message: 'Lesson progress persisted successfully.',
        progress,
        lessonTitle: lesson.title,
      });
    } catch (err: any) {
      console.error('[Curriculum Progress Error]:', err);
      res.status(500).json({ success: false, error: 'Failed to record curriculum progress.' });
    }
  }
);

/**
 * GET /api/curriculum/student-progress/:studentId
 * Retrieve all lesson progress records for a specified student (scoped access)
 */
curriculumRouter.get(
  '/student-progress/:studentId',
  optionalAuthenticate,
  async (req: Request, res: Response) => {
    try {
      const { studentId } = req.params;

      if (req.user) {
        const allowed = await canAccessStudent(req.user, studentId);
        if (!allowed) {
          res.status(403).json({
            success: false,
            error: 'Forbidden',
            message: `Access denied for student '${studentId}'.`,
          });
          return;
        }
      } else if (process.env.NODE_ENV === 'production') {
        res.status(401).json({
          success: false,
          error: 'Unauthorized',
          message: 'Authenticated session required.',
        });
        return;
      }

      const progressRecords = await db.studentLessonProgress.findMany({
        where: { studentId },
        include: {
          lesson: {
            select: {
              id: true,
              title: true,
              contentType: true,
              difficulty: true,
              durationMinutes: true,
              chapter: {
                select: {
                  title: true,
                  chapterNumber: true,
                  subject: { select: { code: true, name: true, gradeLevel: true } },
                },
              },
            },
          },
        },
        orderBy: { lastAttemptedAt: 'desc' },
      });

      res.json({
        success: true,
        studentId,
        count: progressRecords.length,
        progress: progressRecords,
      });
    } catch (err: any) {
      console.error('[Student Progress Error]:', err);
      res.status(500).json({ success: false, error: 'Failed to retrieve student progress.' });
    }
  }
);
