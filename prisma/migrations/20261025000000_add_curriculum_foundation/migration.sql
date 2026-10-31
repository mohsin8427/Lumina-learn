-- LuminaLearn Academy — Phase 3/4 Migration
-- Adds standardized grade attributes, curriculum boards, versions, subjects, chapters, lessons, objectives, and student lesson progress

-- 1. Extend StudentProfile with academicStream and boardCode
ALTER TABLE "StudentProfile" ADD COLUMN IF NOT EXISTS "academicStream" TEXT;
ALTER TABLE "StudentProfile" ADD COLUMN IF NOT EXISTS "boardCode" TEXT NOT NULL DEFAULT 'CBSE';

CREATE INDEX IF NOT EXISTS "StudentProfile_boardCode_idx" ON "StudentProfile"("boardCode");

-- 2. CurriculumBoard Table
CREATE TABLE IF NOT EXISTS "CurriculumBoard" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL UNIQUE,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL DEFAULT 'IN',
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "CurriculumBoard_code_idx" ON "CurriculumBoard"("code");

-- 3. CurriculumVersion Table
CREATE TABLE IF NOT EXISTS "CurriculumVersion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "boardId" TEXT NOT NULL,
    "versionCode" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "academicYear" TEXT NOT NULL DEFAULT '2026-2027',
    "isCurrent" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CurriculumVersion_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "CurriculumBoard"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "CurriculumVersion_boardId_versionCode_key" UNIQUE ("boardId", "versionCode")
);

CREATE INDEX IF NOT EXISTS "CurriculumVersion_boardId_idx" ON "CurriculumVersion"("boardId");

-- 4. CurriculumSubject Table
CREATE TABLE IF NOT EXISTS "CurriculumSubject" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "boardId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "gradeLevel" TEXT NOT NULL,
    "icon" TEXT NOT NULL DEFAULT '📚',
    "color" TEXT NOT NULL DEFAULT 'indigo',
    "stream" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CurriculumSubject_boardId_fkey" FOREIGN KEY ("boardId") REFERENCES "CurriculumBoard"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "CurriculumSubject_boardId_gradeLevel_code_key" UNIQUE ("boardId", "gradeLevel", "code")
);

CREATE INDEX IF NOT EXISTS "CurriculumSubject_gradeLevel_idx" ON "CurriculumSubject"("gradeLevel");
CREATE INDEX IF NOT EXISTS "CurriculumSubject_code_idx" ON "CurriculumSubject"("code");

-- 5. CurriculumChapter Table
CREATE TABLE IF NOT EXISTS "CurriculumChapter" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "versionId" TEXT NOT NULL,
    "subjectId" TEXT NOT NULL,
    "chapterNumber" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "officialReference" TEXT,
    "sourceProvenance" TEXT NOT NULL DEFAULT 'VERIFIED_NCERT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CurriculumChapter_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "CurriculumVersion"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "CurriculumChapter_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "CurriculumSubject"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "CurriculumChapter_subjectId_idx" ON "CurriculumChapter"("subjectId");
CREATE INDEX IF NOT EXISTS "CurriculumChapter_versionId_idx" ON "CurriculumChapter"("versionId");

-- 6. CurriculumLesson Table
CREATE TABLE IF NOT EXISTS "CurriculumLesson" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "chapterId" TEXT NOT NULL,
    "orderIndex" INTEGER NOT NULL DEFAULT 1,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "contentType" TEXT NOT NULL DEFAULT 'interactive_lesson',
    "gameId" TEXT,
    "difficulty" TEXT NOT NULL DEFAULT 'explorer',
    "durationMinutes" INTEGER NOT NULL DEFAULT 15,
    "prerequisites" TEXT NOT NULL DEFAULT '[]',
    "publicationStatus" TEXT NOT NULL DEFAULT 'PUBLISHED',
    "learningOutcomes" TEXT NOT NULL DEFAULT '[]',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CurriculumLesson_chapterId_fkey" FOREIGN KEY ("chapterId") REFERENCES "CurriculumChapter"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "CurriculumLesson_chapterId_idx" ON "CurriculumLesson"("chapterId");
CREATE INDEX IF NOT EXISTS "CurriculumLesson_publicationStatus_idx" ON "CurriculumLesson"("publicationStatus");

-- 7. CurriculumObjective Table
CREATE TABLE IF NOT EXISTS "CurriculumObjective" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "bloomLevel" TEXT NOT NULL DEFAULT 'understand',
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CurriculumObjective_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "CurriculumLesson"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "CurriculumObjective_lessonId_idx" ON "CurriculumObjective"("lessonId");

-- 8. StudentLessonProgress Table
CREATE TABLE IF NOT EXISTS "StudentLessonProgress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NOT_STARTED',
    "score" INTEGER NOT NULL DEFAULT 0,
    "attemptsCount" INTEGER NOT NULL DEFAULT 0,
    "timeSpentSeconds" INTEGER NOT NULL DEFAULT 0,
    "lastAttemptedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "StudentLessonProgress_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "StudentProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "StudentLessonProgress_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "CurriculumLesson"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "StudentLessonProgress_studentId_lessonId_key" UNIQUE ("studentId", "lessonId")
);

CREATE INDEX IF NOT EXISTS "StudentLessonProgress_studentId_idx" ON "StudentLessonProgress"("studentId");
CREATE INDEX IF NOT EXISTS "StudentLessonProgress_lessonId_idx" ON "StudentLessonProgress"("lessonId");
CREATE INDEX IF NOT EXISTS "StudentLessonProgress_status_idx" ON "StudentLessonProgress"("status");
