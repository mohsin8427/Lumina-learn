-- LuminaLearn Academy — Phase 3 Production PostgreSQL Migration
-- Initializes schema tables for users, learners, links, enrollments, attempts, mastery snapshots, audit events, and sessions

-- 1. Users Table
CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT UNIQUE,
    "username" TEXT NOT NULL UNIQUE,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "User_role_idx" ON "User"("role");
CREATE INDEX IF NOT EXISTS "User_username_idx" ON "User"("username");

-- 2. StudentProfile Table
CREATE TABLE IF NOT EXISTS "StudentProfile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL UNIQUE,
    "name" TEXT NOT NULL,
    "gradeLevel" TEXT NOT NULL,
    "avatar" TEXT NOT NULL DEFAULT '🦁',
    "stars" INTEGER NOT NULL DEFAULT 0,
    "level" INTEGER NOT NULL DEFAULT 1,
    "streakDays" INTEGER NOT NULL DEFAULT 1,
    "dailyScreenLimitMinutes" INTEGER NOT NULL DEFAULT 60,
    "parentPin" TEXT NOT NULL DEFAULT '1234',
    "className" TEXT NOT NULL DEFAULT 'Grade 3 - Alpha',
    "teacherLead" TEXT NOT NULL DEFAULT 'Ms. Sarah Jenkins',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "StudentProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "StudentProfile_gradeLevel_idx" ON "StudentProfile"("gradeLevel");
CREATE INDEX IF NOT EXISTS "StudentProfile_className_idx" ON "StudentProfile"("className");

-- 3. ParentChildRelation Table
CREATE TABLE IF NOT EXISTS "ParentChildRelation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "parentId" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "relationshipType" TEXT NOT NULL DEFAULT 'parent',
    "verified" BOOLEAN NOT NULL DEFAULT true,
    "consentGivenAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ParentChildRelation_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ParentChildRelation_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "StudentProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ParentChildRelation_parentId_studentId_key" UNIQUE ("parentId", "studentId")
);

CREATE INDEX IF NOT EXISTS "ParentChildRelation_parentId_idx" ON "ParentChildRelation"("parentId");
CREATE INDEX IF NOT EXISTS "ParentChildRelation_studentId_idx" ON "ParentChildRelation"("studentId");

-- 4. TeacherClass Table
CREATE TABLE IF NOT EXISTS "TeacherClass" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "teacherId" TEXT NOT NULL,
    "className" TEXT NOT NULL,
    "gradeLevel" TEXT NOT NULL,
    "subject" TEXT NOT NULL DEFAULT 'all',
    "academicYear" TEXT NOT NULL DEFAULT '2026-2027',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TeacherClass_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "TeacherClass_teacherId_className_key" UNIQUE ("teacherId", "className")
);

CREATE INDEX IF NOT EXISTS "TeacherClass_teacherId_idx" ON "TeacherClass"("teacherId");
CREATE INDEX IF NOT EXISTS "TeacherClass_className_idx" ON "TeacherClass"("className");

-- 5. ClassEnrollment Table
CREATE TABLE IF NOT EXISTS "ClassEnrollment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "className" TEXT NOT NULL,
    "enrolledAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" TEXT NOT NULL DEFAULT 'active',
    CONSTRAINT "ClassEnrollment_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "StudentProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ClassEnrollment_studentId_className_key" UNIQUE ("studentId", "className")
);

CREATE INDEX IF NOT EXISTS "ClassEnrollment_className_idx" ON "ClassEnrollment"("className");
CREATE INDEX IF NOT EXISTS "ClassEnrollment_studentId_idx" ON "ClassEnrollment"("studentId");

-- 6. ActivityAttempt Table
CREATE TABLE IF NOT EXISTS "ActivityAttempt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "gradeLevel" TEXT NOT NULL,
    "activityType" TEXT NOT NULL DEFAULT 'quiz',
    "totalQuestions" INTEGER NOT NULL DEFAULT 1,
    "correctAnswers" INTEGER NOT NULL DEFAULT 0,
    "score" INTEGER NOT NULL DEFAULT 0,
    "hintsUsed" INTEGER NOT NULL DEFAULT 0,
    "timeSpentSeconds" INTEGER NOT NULL DEFAULT 30,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isDemoData" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ActivityAttempt_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "StudentProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "ActivityAttempt_studentId_subject_topic_idx" ON "ActivityAttempt"("studentId", "subject", "topic");
CREATE INDEX IF NOT EXISTS "ActivityAttempt_studentId_timestamp_idx" ON "ActivityAttempt"("studentId", "timestamp");
CREATE INDEX IF NOT EXISTS "ActivityAttempt_topic_idx" ON "ActivityAttempt"("topic");

-- 7. TopicMasterySnapshot Table
CREATE TABLE IF NOT EXISTS "TopicMasterySnapshot" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "gradeLevel" TEXT NOT NULL,
    "masteryScore" INTEGER NOT NULL,
    "masteryLevel" TEXT NOT NULL,
    "attemptsCount" INTEGER NOT NULL,
    "recentAccuracy" DOUBLE PRECISION NOT NULL,
    "lifetimeAccuracy" DOUBLE PRECISION NOT NULL,
    "avgHints" DOUBLE PRECISION NOT NULL,
    "consistencyBonus" BOOLEAN NOT NULL DEFAULT false,
    "calculatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TopicMasterySnapshot_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "StudentProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "TopicMasterySnapshot_studentId_subject_topic_idx" ON "TopicMasterySnapshot"("studentId", "subject", "topic");
CREATE INDEX IF NOT EXISTS "TopicMasterySnapshot_calculatedAt_idx" ON "TopicMasterySnapshot"("calculatedAt");

-- 8. AuditEvent Table
CREATE TABLE IF NOT EXISTS "AuditEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "actorUserId" TEXT,
    "actorRole" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "resource" TEXT NOT NULL,
    "details" TEXT NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AuditEvent_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "AuditEvent_actorUserId_idx" ON "AuditEvent"("actorUserId");
CREATE INDEX IF NOT EXISTS "AuditEvent_action_idx" ON "AuditEvent"("action");
CREATE INDEX IF NOT EXISTS "AuditEvent_timestamp_idx" ON "AuditEvent"("timestamp");

-- 9. Session Table
CREATE TABLE IF NOT EXISTS "Session" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL UNIQUE,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "Session_userId_idx" ON "Session"("userId");
CREATE INDEX IF NOT EXISTS "Session_tokenHash_idx" ON "Session"("tokenHash");
CREATE INDEX IF NOT EXISTS "Session_expiresAt_idx" ON "Session"("expiresAt");

-- 10. ParentalConsent Table
CREATE TABLE IF NOT EXISTS "ParentalConsent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "parentUserId" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "consentType" TEXT NOT NULL DEFAULT 'COPPA_EDUCATIONAL_DATA',
    "ipAddress" TEXT,
    "verifiedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" TEXT NOT NULL DEFAULT 'VERIFIED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ParentalConsent_parentUserId_fkey" FOREIGN KEY ("parentUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ParentalConsent_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "StudentProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "ParentalConsent_parentUserId_idx" ON "ParentalConsent"("parentUserId");
CREATE INDEX IF NOT EXISTS "ParentalConsent_studentId_idx" ON "ParentalConsent"("studentId");
