export type StandardGradeId =
  | 'pre-k'
  | 'kindergarten'
  | 'grade-1'
  | 'grade-2'
  | 'grade-3'
  | 'grade-4'
  | 'grade-5'
  | 'grade-6'
  | 'grade-7'
  | 'grade-8'
  | 'grade-9'
  | 'grade-10'
  | 'grade-11'
  | 'grade-12';

export type DevelopmentalBand = 'pre-primary' | 'primary' | 'middle-school' | 'high-school';

export type GradeLevel = DevelopmentalBand | StandardGradeId | string;

export type AcademicStream = 'general' | 'science' | 'commerce' | 'humanities';

export type CurriculumBoardCode = 'CBSE' | 'NCERT' | 'EYFS' | 'TS_SSC' | 'ICSE';

export type UserRole = 'student' | 'parent' | 'instructor' | 'admin';

export type Subject = 'math' | 'english' | 'science' | 'coding' | 'typing';

export type DifficultyLevel = 'explorer' | 'adventurer' | 'champion';

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  unlockedAt?: string;
  category: Subject | 'general';
  points: number;
}

export interface Certificate {
  id: string;
  studentName: string;
  courseTitle: string;
  gradeLevel: GradeLevel;
  issuedDate: string;
  instructorName: string;
  sealColor: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  gradeLevel: GradeLevel;
  avatar: string;
  stars: number;
  level: number;
  streakDays: number;
  screenTimeTodayMinutes: number;
  dailyScreenLimitMinutes: number;
  pin: string;
  biometricRegistered: boolean;
  offlineDownloads: string[];
  badges: string[]; // badge IDs
  certificates: Certificate[];
  adaptiveDifficulty: Record<Subject, DifficultyLevel>;
  subjectMastery: Record<Subject, number>; // 0 to 100 percentage
  className?: string;
  teacherLead?: string;
  academicStream?: AcademicStream;
  boardCode?: CurriculumBoardCode | string;
}

export interface CurriculumBoardItem {
  id: string;
  code: CurriculumBoardCode | string;
  name: string;
  country: string;
  description: string;
}

export interface CurriculumSubjectItem {
  id: string;
  boardCode: string;
  code: string;
  name: string;
  gradeLevel: string;
  icon: string;
  color: string;
  stream?: AcademicStream;
}

export interface CurriculumChapterItem {
  id: string;
  chapterNumber: number;
  title: string;
  description: string;
  officialReference?: string;
  sourceProvenance: 'VERIFIED_NCERT' | 'LUMINA_SUPPLEMENTARY' | 'EYFS_FRAMEWORK' | 'TELANGANA_SCERT' | 'CISCE_OFFICIAL';
  subjectId: string;
}

export interface CurriculumLessonItem {
  id: string;
  chapterId: string;
  orderIndex: number;
  title: string;
  description: string;
  contentType: 'interactive_lesson' | 'quiz' | 'rhyme' | 'game' | 'worksheet';
  gameId?: string;
  difficulty: DifficultyLevel;
  durationMinutes: number;
  prerequisites: string[];
  publicationStatus: 'PUBLISHED' | 'DRAFT';
  learningOutcomes: string[];
}

export interface TeacherFeedback {
  id: string;
  studentId: string;
  instructorName: string;
  date: string;
  subject: Subject;
  rating: number; // 1 to 5 stars
  note: string;
  badgeAwarded?: string;
}

export interface ParentalControlSettings {
  dailyLimitMinutes: number;
  bedtimeHour: number; // 24h format, e.g. 20 for 8 PM
  bedtimeMinutes: number;
  blockedSubjects: Subject[];
  nonReaderMode: boolean;
  soundEffects: boolean;
  ttsNarration: boolean;
  parentPin: string;
  coppaEnforced: boolean;
  allowPeerGroupStudy: boolean;
  enableScreenTimeLock?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'curriculum' | 'performance' | 'deadline' | 'alert';
  timestamp: string;
  read: boolean;
  targetRole?: UserRole;
}

export interface MessageThread {
  id: string;
  sender: string;
  senderRole: UserRole;
  recipient: string;
  recipientRole: UserRole;
  studentName?: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface GroupStudyPeer {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  currentStreak: number;
  sharedStars: number;
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  progress: number;
  goal: number;
  completed: boolean;
  category: Subject | 'general';
}

export interface CompanionPet {
  id: string;
  name: string;
  species: 'dragon' | 'pup' | 'cat' | 'owl';
  avatar: string;
  level: number;
  happiness: number; // 0 to 100
  hunger: number; // 0 to 100
  accessory: string; // 'wizard-hat' | 'crown' | 'glasses' | 'astronaut'
}

export interface PrintableWorksheet {
  id: string;
  title: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  instructions: string;
  items: { prompt: string; answerKey?: string; spaceLines?: number }[];
}

export type MasteryStatus = 'insufficient_data' | 'novice' | 'developing' | 'proficient' | 'mastered';

export interface ActivityAttemptRecord {
  id: string;
  studentId: string;
  subject: Subject;
  topic: string;
  gradeLevel: GradeLevel;
  activityType: 'quiz' | 'interactive_game' | 'practice';
  totalQuestions: number;
  correctAnswers: number;
  score: number; // percentage 0-100
  hintsUsed: number;
  timeSpentSeconds: number;
  timestamp: string; // ISO 8601
  isDemoData: boolean;
}

export interface TopicMasteryRecord {
  topic: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  attemptsCount: number;
  totalQuestions: number;
  totalCorrect: number;
  averageAccuracy: number; // 0 - 100%
  recentAccuracy: number; // last 3 attempts weighted average
  hintsUsedTotal: number;
  masteryScore: number; // 0 - 100 calculated deterministically
  masteryLevel: MasteryStatus;
  recommendedDifficulty: DifficultyLevel;
  lastAttemptTimestamp?: string;
  isDemoData: boolean;
}

export interface CurriculumTopic {
  id: string;
  title: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  prerequisites: string[]; // topic IDs
  description: string;
  gameId: string;
  defaultDifficulty: DifficultyLevel;
}

export interface ActivityRecommendation {
  topicId: string;
  topicTitle: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  activityType: 'quiz' | 'interactive_game' | 'practice';
  gameId: string;
  difficulty: DifficultyLevel;
  reason: string;
  type: 'prerequisite_progression' | 'reinforcement' | 'challenge' | 'introductory';
  isReady: boolean;
  currentMasteryScore: number;
}

