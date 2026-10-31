export interface PracticeQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface AssessmentQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  marks: number;
  explanation: string;
}

export interface ObjectiveSeedData {
  code: string;
  bloomLevel: 'remember' | 'understand' | 'apply' | 'analyze';
  description: string;
}

export interface LessonSeedData {
  id: string; // Stable slug ID
  orderIndex: number;
  title: string;
  description: string;
  lessonContent?: string;
  contentType: 'interactive_lesson' | 'quiz' | 'rhyme' | 'game' | 'worksheet';
  gameId?: string;
  difficulty: 'explorer' | 'adventurer' | 'champion';
  durationMinutes: number;
  prerequisites?: string[];
  publicationStatus?: 'PUBLISHED' | 'DRAFT';
  learningOutcomes: string[];
  practiceQuestions?: PracticeQuestion[];
  assessmentQuestions?: AssessmentQuestion[];
  objectives: ObjectiveSeedData[];
}

export interface ChapterSeedData {
  chapterNumber: number;
  title: string;
  description: string;
  officialReference: string;
  sourceProvenance: 'VERIFIED_NCERT' | 'EYFS_FRAMEWORK' | 'LUMINA_SUPPLEMENTARY' | 'TELANGANA_SCERT' | 'CISCE_OFFICIAL';
  officialSourceUrl?: string;
  syllabusVersion?: string;
  verificationStatus?: 'OFFICIALLY_VERIFIED' | 'PENDING_VERIFICATION' | 'CURRICULUM_GAP';
  missingContent?: string;
  lessons: LessonSeedData[];
}

export interface SubjectSeedData {
  code: string;
  name: string;
  gradeLevel: string;
  boardCode: 'CBSE' | 'NCERT' | 'EYFS' | 'TS_SSC' | 'ICSE';
  icon: string;
  color: string;
  stream?: string;
  chapters: ChapterSeedData[];
}
