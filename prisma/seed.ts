import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { INITIAL_ACTIVITY_RECORDS } from '../src/services/adaptiveLearning';
import { seedCurriculumAllBatches } from './curriculum/seedCurriculum';

const prisma = new PrismaClient();

export async function seedDatabase() {
  if (process.env.NODE_ENV === 'production' && process.env.ALLOW_PRODUCTION_SEED !== 'true') {
    throw new Error(
      'CRITICAL SECURITY GUARD: Attempted to run development seed script in PRODUCTION environment. ' +
        'Seeding default test credentials (e.g. Admin123!, Teacher123!) into production is prohibited. ' +
        'To force execution, set ALLOW_PRODUCTION_SEED=true.'
    );
  }

  console.log('🌱 Seeding LuminaLearn Phase 3 & 4 Database (Repeatable, Non-Destructive)...');

  // Default test passwords hashed with bcrypt (cost factor 10)
  const studentPasswordHash = await bcrypt.hash('Student123!', 10);
  const parentPasswordHash = await bcrypt.hash('Parent123!', 10);
  const teacherPasswordHash = await bcrypt.hash('Teacher123!', 10);
  const adminPasswordHash = await bcrypt.hash('Admin123!', 10);

  // 1. Create or update Standardized Student Users and Profiles
  const studentsData = [
    {
      id: 'student-leo',
      username: 'leo',
      name: 'Leo Chen',
      gradeLevel: 'kindergarten',
      avatar: '🦁',
      className: 'Class KG-A · Little Explorers',
      teacherLead: 'Ms. Emily Vance',
      boardCode: 'EYFS',
      academicStream: null,
      stars: 380,
      level: 4,
    },
    {
      id: 'student-maya',
      username: 'maya',
      name: 'Maya Patel',
      gradeLevel: 'grade-4',
      avatar: '🦊',
      className: 'Grade 4 - Alpha',
      teacherLead: 'Ms. Sarah Jenkins',
      boardCode: 'CBSE',
      academicStream: null,
      stars: 520,
      level: 6,
    },
    {
      id: 'student-sam',
      username: 'samir',
      name: 'Samir Al-Mansoor',
      gradeLevel: 'grade-7',
      avatar: '🐼',
      className: 'Grade 7 - STEM',
      teacherLead: 'Mr. David Chen',
      boardCode: 'CBSE',
      academicStream: null,
      stars: 430,
      level: 5,
    },
    {
      id: 'student-elena',
      username: 'elena',
      name: 'Elena Rostova',
      gradeLevel: 'grade-11',
      avatar: '🦉',
      className: 'Grade 11 - Science',
      teacherLead: 'Dr. Aris Thorne',
      boardCode: 'CBSE',
      academicStream: 'science',
      stars: 640,
      level: 8,
    },
    {
      id: 'student-rahul-ts',
      username: 'rahul',
      name: 'Rahul Rao',
      gradeLevel: 'grade-10',
      avatar: '🐯',
      className: 'Class 10 - Telangana SSC',
      teacherLead: 'Mr. Venkat Reddy',
      boardCode: 'TS_SSC',
      academicStream: null,
      stars: 580,
      level: 7,
    },
    {
      id: 'student-rohan-icse',
      username: 'rohan',
      name: 'Rohan Mukherjee',
      gradeLevel: 'grade-10',
      avatar: '🦅',
      className: 'Class 10 - ICSE Board',
      teacherLead: 'Mrs. Debolina Sen',
      boardCode: 'ICSE',
      academicStream: null,
      stars: 610,
      level: 7,
    },
    {
      id: 'student-priya-cbse',
      username: 'priya',
      name: 'Priya Sharma',
      gradeLevel: 'grade-10',
      avatar: '🐬',
      className: 'Class 10 - CBSE Board',
      teacherLead: 'Mrs. Anjali Gupta',
      boardCode: 'CBSE',
      academicStream: null,
      stars: 590,
      level: 7,
    },
    {
      id: 'student-arjun-comm',
      username: 'arjun',
      name: 'Arjun Kapoor',
      gradeLevel: 'grade-12',
      avatar: '🐺',
      className: 'Class 12 - Commerce',
      teacherLead: 'Mr. Rajesh Mehra',
      boardCode: 'CBSE',
      academicStream: 'commerce',
      stars: 720,
      level: 9,
    },
    {
      id: 'student-ananya-hum',
      username: 'ananya',
      name: 'Ananya Sen',
      gradeLevel: 'grade-12',
      avatar: '🦚',
      className: 'Class 12 - Humanities',
      teacherLead: 'Dr. Nandita Roy',
      boardCode: 'CBSE',
      academicStream: 'humanities',
      stars: 750,
      level: 9,
    },
  ];

  for (const s of studentsData) {
    const user = await prisma.user.upsert({
      where: { username: s.username },
      update: {
        name: s.name,
        role: 'student',
      },
      create: {
        username: s.username,
        passwordHash: studentPasswordHash,
        name: s.name,
        role: 'student',
      },
    });

    await prisma.studentProfile.upsert({
      where: { id: s.id },
      update: {
        userId: user.id,
        name: s.name,
        gradeLevel: s.gradeLevel,
        avatar: s.avatar,
        className: s.className,
        teacherLead: s.teacherLead,
        boardCode: s.boardCode,
        academicStream: s.academicStream,
        stars: s.stars,
        level: s.level,
        parentPin: '1234',
      },
      create: {
        id: s.id,
        userId: user.id,
        name: s.name,
        gradeLevel: s.gradeLevel,
        avatar: s.avatar,
        className: s.className,
        teacherLead: s.teacherLead,
        boardCode: s.boardCode,
        academicStream: s.academicStream,
        stars: s.stars,
        level: s.level,
        parentPin: '1234',
      },
    });

    // Enroll each student into their respective class section
    await prisma.classEnrollment.upsert({
      where: {
        studentId_className: {
          studentId: s.id,
          className: s.className,
        },
      },
      update: { status: 'active' },
      create: {
        studentId: s.id,
        className: s.className,
        status: 'active',
      },
    });
  }

  // 2. Parent User
  const parentUser = await prisma.user.upsert({
    where: { username: 'parent' },
    update: {
      name: 'Elena Vance (Parent)',
      email: 'parent@luminalearn.org',
      role: 'parent',
    },
    create: {
      username: 'parent',
      email: 'parent@luminalearn.org',
      passwordHash: parentPasswordHash,
      name: 'Elena Vance (Parent)',
      role: 'parent',
    },
  });

  // Link Parent to Leo and Maya with verified consent
  await prisma.parentChildRelation.upsert({
    where: {
      parentId_studentId: {
        parentId: parentUser.id,
        studentId: 'student-leo',
      },
    },
    update: { verified: true },
    create: {
      parentId: parentUser.id,
      studentId: 'student-leo',
      relationshipType: 'mother',
      verified: true,
      consentGivenAt: new Date(),
    },
  });

  await prisma.parentChildRelation.upsert({
    where: {
      parentId_studentId: {
        parentId: parentUser.id,
        studentId: 'student-maya',
      },
    },
    update: { verified: true },
    create: {
      parentId: parentUser.id,
      studentId: 'student-maya',
      relationshipType: 'mother',
      verified: true,
      consentGivenAt: new Date(),
    },
  });

  // Strict Scoping: Delete any links to unlinked children (Sam, Elena, Rahul, Rohan, etc.)
  await prisma.parentChildRelation.deleteMany({
    where: {
      parentId: parentUser.id,
      studentId: { notIn: ['student-leo', 'student-maya'] },
    },
  });

  // Parental Consent audit documentation for linked children
  const existingConsent = await prisma.parentalConsent.findFirst({
    where: { parentUserId: parentUser.id },
  });
  if (!existingConsent) {
    await prisma.parentalConsent.createMany({
      data: ['student-leo', 'student-maya'].map((sid) => ({
        parentUserId: parentUser.id,
        studentId: sid,
        consentType: 'COPPA_EDUCATIONAL_DATA_ACCESS',
        status: 'VERIFIED',
      })),
    });
  }

  // 3. Teacher Users & Class Assignments
  const teacherUser = await prisma.user.upsert({
    where: { username: 'teacher' },
    update: {
      name: 'Ms. Sarah Jenkins',
      email: 'teacher@luminalearn.org',
      role: 'instructor',
    },
    create: {
      username: 'teacher',
      email: 'teacher@luminalearn.org',
      passwordHash: teacherPasswordHash,
      name: 'Ms. Sarah Jenkins',
      role: 'instructor',
    },
  });

  await prisma.teacherClass.upsert({
    where: {
      teacherId_className: {
        teacherId: teacherUser.id,
        className: 'Grade 4 - Alpha',
      },
    },
    update: { gradeLevel: 'grade-4' },
    create: {
      teacherId: teacherUser.id,
      className: 'Grade 4 - Alpha',
      gradeLevel: 'grade-4',
      subject: 'all',
      academicYear: '2026-2027',
    },
  });

  // 4. Admin User
  const adminUser = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {
      name: 'Dr. Marcus Vance (Admin)',
      email: 'admin@luminalearn.org',
      role: 'admin',
    },
    create: {
      username: 'admin',
      email: 'admin@luminalearn.org',
      passwordHash: adminPasswordHash,
      name: 'Dr. Marcus Vance (Admin)',
      role: 'admin',
    },
  });

  // 5. Seed Master Multi-Board Curriculum Foundation (All Batches: CBSE, TS_SSC, ICSE, EYFS)
  await seedCurriculumAllBatches();

  // 6. Record Maya's initial completed progress on lesson 1
  await prisma.studentLessonProgress.upsert({
    where: {
      studentId_lessonId: {
        studentId: 'student-maya',
        lessonId: 'cbse-g4-math-ch4-fractions',
      },
    },
    update: {},
    create: {
      studentId: 'student-maya',
      lessonId: 'cbse-g4-math-ch4-fractions',
      status: 'COMPLETED',
      score: 100,
      attemptsCount: 2,
      timeSpentSeconds: 90,
      completedAt: new Date(),
    },
  });

  // 7. Seed Benchmark Activity Attempts
  console.log(`Seeding ${INITIAL_ACTIVITY_RECORDS.length} benchmark activity attempts...`);
  for (const record of INITIAL_ACTIVITY_RECORDS) {
    await prisma.activityAttempt.upsert({
      where: { id: record.id },
      update: {
        studentId: record.studentId,
        subject: record.subject,
        topic: record.topic,
        gradeLevel: record.gradeLevel,
        activityType: record.activityType,
        totalQuestions: record.totalQuestions,
        correctAnswers: record.correctAnswers,
        score: record.score,
        hintsUsed: record.hintsUsed,
        timeSpentSeconds: record.timeSpentSeconds,
        timestamp: new Date(record.timestamp),
        isDemoData: record.isDemoData ?? true,
      },
      create: {
        id: record.id,
        studentId: record.studentId,
        subject: record.subject,
        topic: record.topic,
        gradeLevel: record.gradeLevel,
        activityType: record.activityType,
        totalQuestions: record.totalQuestions,
        correctAnswers: record.correctAnswers,
        score: record.score,
        hintsUsed: record.hintsUsed,
        timeSpentSeconds: record.timeSpentSeconds,
        timestamp: new Date(record.timestamp),
        isDemoData: record.isDemoData ?? true,
      },
    });
  }

  // 8. Record Initial System Seed in Audit Log
  await prisma.auditEvent.create({
    data: {
      actorUserId: adminUser.id,
      actorRole: 'admin',
      action: 'SYSTEM_SEEDED_PHASE4',
      resource: '/database/seed',
      details: JSON.stringify({
        studentsCount: studentsData.length,
        curriculumBoards: 3,
        lessonsCount: 5,
        timestamp: new Date().toISOString(),
      }),
    },
  });

  console.log('✅ LuminaLearn database seeding complete with CBSE/NCERT curriculum.');
}

if (process.argv[1]?.endsWith('seed.ts') || process.argv[1]?.endsWith('seed.js')) {
  seedDatabase()
    .catch((e) => {
      console.error('Error during seeding:', e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
