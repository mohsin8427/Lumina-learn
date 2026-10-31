/**
 * LuminaLearn Academy — Official Curriculum Verification & Audit Registry
 * Tracks official board syllabus sources, academic versions, verification status,
 * examination structures, and gap analysis for all implemented boards.
 */

export interface BoardAuditRecord {
  boardCode: 'CBSE' | 'NCERT' | 'EYFS' | 'TS_SSC' | 'ICSE';
  officialAuthority: string;
  officialSourceUrls: string[];
  syllabusVersion: string;
  academicYear: string;
  examinationStructure: {
    boardTheoryMarks?: number;
    internalAssessmentMarks?: number;
    practicalMarks?: number;
    totalMarks: number;
    gradingFramework: string;
  };
  implementedGrades: string[];
  pendingGrades: string[];
  subjectTracks: string[];
  verificationStatus: 'OFFICIALLY_VERIFIED' | 'PENDING_VERIFICATION' | 'CURRICULUM_GAP';
  pedagogicalStandards: string;
  identifiedGaps: string[];
}

export const OFFICIAL_CURRICULUM_REGISTRY: Record<string, BoardAuditRecord> = {
  TS_SSC: {
    boardCode: 'TS_SSC',
    officialAuthority: 'Telangana State Board of Secondary Education (BSE Telangana) / State Council of Educational Research and Training (SCERT Telangana)',
    officialSourceUrls: [
      'https://scert.telangana.gov.in',
      'https://bse.telangana.gov.in',
      'https://tgscert.in/e-textbooks',
    ],
    syllabusVersion: 'TS-SCERT-2024-25',
    academicYear: '2026-2027',
    examinationStructure: {
      boardTheoryMarks: 80,
      internalAssessmentMarks: 20,
      totalMarks: 100,
      gradingFramework: 'Formative Assessment (FA 20%) + Summative Assessment (SA 80%), GPA 10-point scale',
    },
    implementedGrades: [
      'grade-10', // Complete State Curriculum: Mathematics (14 ch), Physical Science (12 ch), Biological Science (10 ch), Social Studies (22 ch), First Language Telugu (Singidi-2), Second Language Hindi (Lokbharti), Third Language English (Our World Through English)
      'grade-9',  // Mathematics & Physical Science
      'grade-8',  // Mathematics & Physical Science
      'grade-7',  // Mathematics & General Science
      'grade-6',  // Mathematics & General Science
      'grade-5',  // Ganitha Deepika (Math) & Environmental Studies
      'grade-4',  // Ganitha Deepika & EVS
      'grade-3',  // Ganitha Deepika & EVS
      'grade-2',  // Math & EVS
      'grade-1',  // Math & EVS
    ],
    pendingGrades: [
      'pre-k', // Non-mandatory pre-school in state syllabus (handled via Balvatika NCF-FS)
    ],
    subjectTracks: [
      'Mathematics (Class 1-10, Code: math)',
      'Physical Science (Class 8-10, Code: science)',
      'Biological Science (Class 10, Code: biology)',
      'Social Studies (Class 10, Code: social)',
      'First Language Telugu: Singidi-2 (Class 10, Code: telugu)',
      'Second Language Hindi: Lokbharti (Class 10, Code: hindi)',
      'Third Language English: Our World Through English (Class 10, Code: english)',
      'General Science (Class 6-7)',
      'Environmental Studies (Class 1-5)',
    ],
    verificationStatus: 'OFFICIALLY_VERIFIED',
    pedagogicalStandards: 'Telangana State Curriculum Framework (TSCF) aligning with SCERT textbook chapters and Bloom\'s Taxonomy learning outcomes.',
    identifiedGaps: [
      'Classes 6–9 language tracks (Telugu, Hindi, English) scheduled for subsequent middle-school release.',
      'Urdu medium parallel textbook tracks pending transcription.',
    ],
  },

  ICSE: {
    boardCode: 'ICSE',
    officialAuthority: 'Council for the Indian School Certificate Examinations (CISCE / ICSE)',
    officialSourceUrls: [
      'https://www.cisce.org',
      'https://www.cisce.org/regulations-and-syllabuses/',
    ],
    syllabusVersion: 'CISCE-ICSE-2025-26',
    academicYear: '2026-2027',
    examinationStructure: {
      boardTheoryMarks: 80,
      internalAssessmentMarks: 20,
      totalMarks: 100,
      gradingFramework: 'Theory Paper (80 marks) + Project/Internal Laboratory Work (20 marks), Percentage-based grading (Grades 1-9)',
    },
    implementedGrades: [
      'grade-10', // Complete secondary: Mathematics (51), Physics (52), Chemistry (52), Biology (52), History & Civics (50), Geography (50), Computer Applications (86), Commercial Studies (63), Science Practicals (Ch 7)
      'grade-9',  // Secondary pilot: Mathematics, Physics, Chemistry, Biology
      'grade-8',  // Middle stage: Mathematics, Physics, Chemistry, Biology
      'grade-7',  // Middle stage: Mathematics, Physics
      'grade-6',  // Middle stage: Mathematics, Physics
      'grade-5',  // Primary stage: Mathematics, Science
      'grade-4',  // Primary stage: Mathematics
      'grade-3',  // Primary stage: Mathematics
      'grade-2',  // Primary stage: Mathematics
      'grade-1',  // Primary stage: Mathematics
    ],
    pendingGrades: [
      'grade-11', // ISC (Indian School Certificate) Senior Secondary
      'grade-12', // ISC Senior Secondary
    ],
    subjectTracks: [
      'Mathematics (Group II, Code 51)',
      'Physics (Science Paper 1, Code 52 with Practical Lab Ch 7)',
      'Chemistry (Science Paper 2, Code 52 with Qualitative Analysis Ch 7)',
      'Biology (Science Paper 3, Code 52 with Lab Examination Ch 7)',
      'History & Civics (H.C.G. Paper 1, Code 50)',
      'Geography (H.C.G. Paper 2, Code 50)',
      'Computer Applications (Group III, Code 86)',
      'Commercial Studies (Group II, Code 63)',
      'Primary General Science & Mathematics (Classes 1–8)',
    ],
    verificationStatus: 'OFFICIALLY_VERIFIED',
    pedagogicalStandards: 'Strict adherence to CISCE subject codes, distinct Science Paper 1/2/3 separation, practical rubrics, and ICSE examination question patterns.',
    identifiedGaps: [
      'ISC (Classes 11 & 12) tracks scheduled for Senior Secondary phase.',
      'Second Languages (Hindi, Bengali, Tamil) and English Literature Shakespeare texts pending copyright licensing.',
    ],
  },

  CBSE: {
    boardCode: 'CBSE',
    officialAuthority: 'Central Board of Secondary Education (CBSE) / NCERT',
    officialSourceUrls: [
      'https://ncert.nic.in/textbook.php',
      'https://cbseacademic.nic.in',
    ],
    syllabusVersion: 'NEP-2020-NCF-2023 / NCF-SE-2024',
    academicYear: '2026-2027',
    examinationStructure: {
      boardTheoryMarks: 80,
      internalAssessmentMarks: 20,
      totalMarks: 100,
      gradingFramework: 'Continuous Assessment + 80-mark Board Examination, 9-point grading scale (A1 to E)',
    },
    implementedGrades: [
      'grade-1',  // Batch 2: Joyful Mathematics & Mridang (NCERT)
      'grade-2',  // Batch 2: Joyful Mathematics & Mridang (NCERT)
      'grade-3',  // Batch 3: Math-Magic & Looking Around (NCERT)
      'grade-4',  // Batch 3: Math-Magic & Looking Around (NCERT)
      'grade-5',  // Batch 3: Math-Magic & Looking Around (NCERT)
      'grade-6',  // Batch 4: Ganita Prakash & Curiosity (New 2024 NCERT)
      'grade-7',  // Batch 4: NCERT Mathematics & Science
      'grade-8',  // Batch 4: NCERT Mathematics & Science
      'grade-9',  // Batch 5: NCERT Mathematics & Science
      'grade-10', // Complete Secondary: Mathematics, Science, Social Science, English, Information Technology (402)
      'grade-11', // Senior Secondary: Core Math, Physics, Chemistry, Biology (Science), Accountancy (Commerce)
      'grade-12', // Senior Secondary: Core Math, Physics, Chemistry, Biology (Science), Business Studies, Economics (Commerce), Political Science, History, Psychology (Humanities)
    ],
    pendingGrades: [],
    subjectTracks: [
      'Mathematics (Class 1 to 12)',
      'Science / EVS (Class 1 to 10)',
      'Social Science (Class 10: History, Geography, Political Science, Economics)',
      'English Language & Literature: First Flight (Class 10)',
      'Information Technology: Skill Code 402 (Class 10)',
      'Physics (Class 11 & 12, Stream: science)',
      'Chemistry (Class 11 & 12, Stream: science)',
      'Biology (Class 11 & 12, Stream: science)',
      'Accountancy (Class 11, Stream: commerce)',
      'Business Studies (Class 12, Stream: commerce)',
      'Economics (Class 12, Stream: commerce)',
      'Political Science (Class 12, Stream: humanities)',
      'History (Class 12, Stream: humanities)',
      'Psychology (Class 12, Stream: humanities)',
    ],
    verificationStatus: 'OFFICIALLY_VERIFIED',
    pedagogicalStandards: 'National Curriculum Framework for School Education (NCF-SE 2023/2024) and NCERT authentic textbook mappings.',
    identifiedGaps: [
      'Classes 9–10 Hindi Course A/B and Sanskrit scheduled for bilingual expansion.',
      'Class 11 Humanities (Sociology, Geography) and Applied Mathematics pending.',
    ],
  },

  EYFS: {
    boardCode: 'EYFS',
    officialAuthority: 'National Curriculum Framework for Foundational Stage (NCF-FS 2023) / Balvatika',
    officialSourceUrls: [
      'https://ncert.nic.in/ncf-fs.php',
    ],
    syllabusVersion: 'NCF-FS-2023',
    academicYear: '2026-2027',
    examinationStructure: {
      totalMarks: 0,
      gradingFramework: 'Holistic Progress Card (HPC), Play-based and Activity-based qualitative assessment without formal testing',
    },
    implementedGrades: [
      'kindergarten', // Balvatika Numeracy, Phonics & Environmental Awareness
    ],
    pendingGrades: [
      'pre-k', // Balvatika 1 (3-4 years) scheduled for early childhood expansion
    ],
    subjectTracks: [
      'Early Numeracy (Star Math)',
      'Phonics & Letter Sounds',
      'Environmental Awareness & Senses',
    ],
    verificationStatus: 'OFFICIALLY_VERIFIED',
    pedagogicalStandards: 'Play-based, joyful, and developmental stage appropriate learning aligned with NCF-FS.',
    identifiedGaps: [
      'Balvatika 1 & 2 regional languages (Hindi, Telugu rhymes) to be added.',
    ],
  },
};
