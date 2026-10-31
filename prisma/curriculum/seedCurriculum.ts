import { PrismaClient } from '@prisma/client';
import { SubjectSeedData } from './types';
import { KINDERGARTEN_CURRICULUM } from './kindergarten';
import { PRIMARY_1_2_CURRICULUM } from './primary1_2';
import { PREPARATORY_3_5_CURRICULUM } from './preparatory3_5';
import { TELANGANA_SSC_CLASS10_CURRICULUM } from './telanganaSscClass10';
import { TELANGANA_SSC_CLASS10_COMPLETION_CURRICULUM } from './telanganaSscClass10BioSocialLanguages';
import { TELANGANA_SSC_CLASSES_6_9_CURRICULUM } from './telanganaSscClasses6_9';
import { TELANGANA_SSC_PRIMARY_CURRICULUM } from './telanganaSscPrimary';
import { ICSE_SECONDARY_9_10_CURRICULUM } from './icseSecondary9_10';
import { ICSE_SECONDARY_COMPLETION_CURRICULUM } from './icseSecondaryComplete';
import { ICSE_MIDDLE_PRIMARY_1_8_CURRICULUM } from './icseMiddlePrimary1_8';
import { CBSE_MIDDLE_6_8_CURRICULUM } from './cbseMiddle6_8';
import { CBSE_SECONDARY_9_10_CURRICULUM } from './cbseSecondary9_10';
import { CBSE_SECONDARY_COMPLETION_CURRICULUM } from './cbseSecondarySocialEnglishIT';
import { CBSE_SENIOR_SECONDARY_11_12_CURRICULUM } from './cbseSeniorSecondary11_12';
import { CBSE_SENIOR_SECONDARY_STREAMS_CURRICULUM } from './cbseSeniorSecondaryStreams';

const prisma = new PrismaClient();

export async function seedCurriculumBatch(
  subjects: SubjectSeedData[],
  batchName: string = 'Curriculum Batch'
) {
  console.log(`\n📚 Seeding ${batchName} (${subjects.length} subjects)...`);

  // 1. Ensure Boards Exist (CBSE, NCERT, EYFS, Telangana SSC, ICSE/CISCE)
  const cbseBoard = await prisma.curriculumBoard.upsert({
    where: { code: 'CBSE' },
    update: {},
    create: {
      code: 'CBSE',
      name: 'Central Board of Secondary Education',
      country: 'IN',
      description: 'National curriculum framework for primary, secondary, and senior secondary schools in India.',
    },
  });

  const ncertBoard = await prisma.curriculumBoard.upsert({
    where: { code: 'NCERT' },
    update: {},
    create: {
      code: 'NCERT',
      name: 'National Council of Educational Research and Training',
      country: 'IN',
      description: 'Official textbooks, curriculum research, and pedagogic framework for Indian school education.',
    },
  });

  const eyfsBoard = await prisma.curriculumBoard.upsert({
    where: { code: 'EYFS' },
    update: {},
    create: {
      code: 'EYFS',
      name: 'Foundational Stage & Balvatika (NCF-FS)',
      country: 'IN',
      description: 'National Curriculum Framework for Foundational Stage (NCF-FS 2023) and Early Childhood Education.',
    },
  });

  const tsBoard = await prisma.curriculumBoard.upsert({
    where: { code: 'TS_SSC' },
    update: {},
    create: {
      code: 'TS_SSC',
      name: 'Telangana State Board of Secondary Education (SSC)',
      country: 'IN',
      description: 'Telangana State Council of Educational Research and Training (SCERT) curriculum and State Board.',
    },
  });

  const icseBoard = await prisma.curriculumBoard.upsert({
    where: { code: 'ICSE' },
    update: {},
    create: {
      code: 'ICSE',
      name: 'Council for the Indian School Certificate Examinations (CISCE / ICSE)',
      country: 'IN',
      description: 'All-India board for comprehensive English-medium ICSE and ISC examinations.',
    },
  });

  const boardsMap: Record<string, string> = {
    CBSE: cbseBoard.id,
    NCERT: ncertBoard.id,
    EYFS: eyfsBoard.id,
    TS_SSC: tsBoard.id,
    ICSE: icseBoard.id,
  };

  // 2. Ensure Active Curriculum Versions Exist
  const cbseVersion = await prisma.curriculumVersion.upsert({
    where: {
      boardId_versionCode: {
        boardId: cbseBoard.id,
        versionCode: 'NEP-2020-NCF-2023',
      },
    },
    update: {},
    create: {
      boardId: cbseBoard.id,
      versionCode: 'NEP-2020-NCF-2023',
      title: 'National Curriculum Framework (NCF-SE / NCF-FS)',
      academicYear: '2026-2027',
      isCurrent: true,
    },
  });

  const tsVersion = await prisma.curriculumVersion.upsert({
    where: {
      boardId_versionCode: {
        boardId: tsBoard.id,
        versionCode: 'TS-SCERT-2024',
      },
    },
    update: {},
    create: {
      boardId: tsBoard.id,
      versionCode: 'TS-SCERT-2024',
      title: 'Telangana SCERT State Curriculum Framework',
      academicYear: '2026-2027',
      isCurrent: true,
    },
  });

  const icseVersion = await prisma.curriculumVersion.upsert({
    where: {
      boardId_versionCode: {
        boardId: icseBoard.id,
        versionCode: 'CISCE-NEP-2024',
      },
    },
    update: {},
    create: {
      boardId: icseBoard.id,
      versionCode: 'CISCE-NEP-2024',
      title: 'CISCE Curriculum Guidelines for ICSE Schools',
      academicYear: '2026-2027',
      isCurrent: true,
    },
  });

  const boardVersionMap: Record<string, string> = {
    CBSE: cbseVersion.id,
    NCERT: cbseVersion.id,
    EYFS: cbseVersion.id,
    TS_SSC: tsVersion.id,
    ICSE: icseVersion.id,
  };

  let totalChapters = 0;
  let totalLessons = 0;
  let totalObjectives = 0;

  for (const s of subjects) {
    const boardId = boardsMap[s.boardCode] || cbseBoard.id;
    const versionId = boardVersionMap[s.boardCode] || cbseVersion.id;

    // Upsert Subject
    const subject = await prisma.curriculumSubject.upsert({
      where: {
        boardId_gradeLevel_code: {
          boardId,
          gradeLevel: s.gradeLevel,
          code: s.code,
        },
      },
      update: {
        name: s.name,
        icon: s.icon,
        color: s.color,
        stream: s.stream || null,
      },
      create: {
        boardId,
        code: s.code,
        name: s.name,
        gradeLevel: s.gradeLevel,
        icon: s.icon,
        color: s.color,
        stream: s.stream || null,
      },
    });

    for (const ch of s.chapters) {
      // Find or create Chapter
      let chapter = await prisma.curriculumChapter.findFirst({
        where: {
          subjectId: subject.id,
          chapterNumber: ch.chapterNumber,
        },
      });

      if (!chapter) {
        chapter = await prisma.curriculumChapter.create({
          data: {
            versionId,
            subjectId: subject.id,
            chapterNumber: ch.chapterNumber,
            title: ch.title,
            description: ch.description,
            officialReference: ch.officialReference,
            sourceProvenance: ch.sourceProvenance,
            officialSourceUrl: ch.officialSourceUrl || null,
            syllabusVersion: ch.syllabusVersion || null,
            verificationStatus: ch.verificationStatus || 'OFFICIALLY_VERIFIED',
            missingContent: ch.missingContent || null,
          },
        });
      } else {
        chapter = await prisma.curriculumChapter.update({
          where: { id: chapter.id },
          data: {
            versionId,
            title: ch.title,
            description: ch.description,
            officialReference: ch.officialReference,
            sourceProvenance: ch.sourceProvenance,
            officialSourceUrl: ch.officialSourceUrl || chapter.officialSourceUrl,
            syllabusVersion: ch.syllabusVersion || chapter.syllabusVersion,
            verificationStatus: ch.verificationStatus || chapter.verificationStatus,
            missingContent: ch.missingContent || chapter.missingContent,
          },
        });
      }
      totalChapters++;

      for (const l of ch.lessons) {
        // Upsert Lesson by stable slug ID
        const lesson = await prisma.curriculumLesson.upsert({
          where: { id: l.id },
          update: {
            chapterId: chapter.id,
            orderIndex: l.orderIndex,
            title: l.title,
            description: l.description,
            lessonContent: l.lessonContent || null,
            contentType: l.contentType,
            gameId: l.gameId || null,
            difficulty: l.difficulty,
            durationMinutes: l.durationMinutes,
            prerequisites: JSON.stringify(l.prerequisites || []),
            publicationStatus: l.publicationStatus || 'PUBLISHED',
            learningOutcomes: JSON.stringify(l.learningOutcomes || []),
            practiceQuestions: JSON.stringify(l.practiceQuestions || []),
            assessmentQuestions: JSON.stringify(l.assessmentQuestions || []),
          },
          create: {
            id: l.id,
            chapterId: chapter.id,
            orderIndex: l.orderIndex,
            title: l.title,
            description: l.description,
            lessonContent: l.lessonContent || null,
            contentType: l.contentType,
            gameId: l.gameId || null,
            difficulty: l.difficulty,
            durationMinutes: l.durationMinutes,
            prerequisites: JSON.stringify(l.prerequisites || []),
            publicationStatus: l.publicationStatus || 'PUBLISHED',
            learningOutcomes: JSON.stringify(l.learningOutcomes || []),
            practiceQuestions: JSON.stringify(l.practiceQuestions || []),
            assessmentQuestions: JSON.stringify(l.assessmentQuestions || []),
          },
        });
        totalLessons++;

        // Upsert Objectives
        for (const obj of l.objectives) {
          const existingObj = await prisma.curriculumObjective.findFirst({
            where: { lessonId: lesson.id, code: obj.code },
          });

          if (!existingObj) {
            await prisma.curriculumObjective.create({
              data: {
                lessonId: lesson.id,
                code: obj.code,
                bloomLevel: obj.bloomLevel,
                description: obj.description,
              },
            });
          } else {
            await prisma.curriculumObjective.update({
              where: { id: existingObj.id },
              data: {
                bloomLevel: obj.bloomLevel,
                description: obj.description,
              },
            });
          }
          totalObjectives++;
        }
      }
    }
  }

  console.log(
    `✅ [${batchName}] Seeded: ${subjects.length} subjects, ${totalChapters} chapters, ${totalLessons} lessons, ${totalObjectives} objectives.`
  );
}

// Master non-destructive runner for ALL curriculum batches across ALL boards
export async function seedCurriculumAllBatches() {
  try {
    console.log('🚀 Starting Master Multi-Board Curriculum Seeding...');

    // 1. Foundational & Primary CBSE/NCERT (Batches 1–3)
    await seedCurriculumBatch(KINDERGARTEN_CURRICULUM, 'Batch 1: Kindergarten (Balvatika / NCF-FS)');
    await seedCurriculumBatch(PRIMARY_1_2_CURRICULUM, 'Batch 2: Classes 1 & 2 (Joyful Math & Mridang)');
    await seedCurriculumBatch(PREPARATORY_3_5_CURRICULUM, 'Batch 3: Classes 3–5 (Math-Magic & Looking Around)');

    // 2. Middle & Secondary CBSE/NCERT (Batches 4–6 + Multi-Stream Completion)
    await seedCurriculumBatch(CBSE_MIDDLE_6_8_CURRICULUM, 'Batch 4: Classes 6–8 (Ganita Prakash & Curiosity)');
    await seedCurriculumBatch(CBSE_SECONDARY_9_10_CURRICULUM, 'Batch 5: Classes 9 & 10 (NCERT Secondary)');
    await seedCurriculumBatch(CBSE_SECONDARY_COMPLETION_CURRICULUM, 'CBSE Secondary Completion: Classes 9 & 10 Social Science, English, IT 402');
    await seedCurriculumBatch(CBSE_SENIOR_SECONDARY_11_12_CURRICULUM, 'Batch 6: Classes 11 & 12 (NCERT Senior Secondary Math & Physics)');
    await seedCurriculumBatch(CBSE_SENIOR_SECONDARY_STREAMS_CURRICULUM, 'CBSE Senior Secondary Streams: Science, Commerce & Humanities (11 & 12)');

    // 3. Telangana SSC (Full Class 10 Math, Physical Science, Biology, Social & Languages + Classes 6–9 + Primary 1–5)
    await seedCurriculumBatch(TELANGANA_SSC_CLASS10_CURRICULUM, 'Telangana SSC: Class 10 Mathematics & Physical Science');
    await seedCurriculumBatch(TELANGANA_SSC_CLASS10_COMPLETION_CURRICULUM, 'Telangana SSC: Class 10 Biological Science, Social Studies, Telugu, Hindi, English');
    await seedCurriculumBatch(TELANGANA_SSC_CLASSES_6_9_CURRICULUM, 'Telangana SSC: Classes 6–9 Upper Primary & Secondary');
    await seedCurriculumBatch(TELANGANA_SSC_PRIMARY_CURRICULUM, 'Telangana SSC: Classes 1–5 Primary');

    // 4. ICSE / CISCE (Secondary Physics, Chemistry, Biology, History & Civics, Geography, Computer Applications, Commercial Studies & Practicals)
    await seedCurriculumBatch(ICSE_SECONDARY_9_10_CURRICULUM, 'ICSE / CISCE: Classes 9 & 10 Secondary (Separate Physics, Chemistry, Biology Tracks)');
    await seedCurriculumBatch(ICSE_SECONDARY_COMPLETION_CURRICULUM, 'ICSE / CISCE: Classes 9 & 10 History & Civics, Geography, Computer Applications, Commercial Studies & Science Practicals');
    await seedCurriculumBatch(ICSE_MIDDLE_PRIMARY_1_8_CURRICULUM, 'ICSE / CISCE: Classes 1–8 Middle & Primary Stage');

    console.log('\n🎉 ALL MULTI-BOARD CURRICULUM BATCHES SEEDED SUCCESSFULLY.');
  } catch (err) {
    console.error('Master Curriculum Seeding Error:', err);
    throw err;
  } finally {
    await prisma.$disconnect();
  }
}

if (process.argv[1]?.endsWith('seedCurriculum.ts') || process.argv[1]?.endsWith('seedCurriculum.js')) {
  seedCurriculumAllBatches()
    .then(() => {
      console.log('✅ Master curriculum seeding process complete.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Fatal master curriculum seeding error:', err);
      process.exit(1);
    });
}
