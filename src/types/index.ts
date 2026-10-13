export type GradeLevel = 'pre-primary' | 'primary' | 'middle-school' | 'high-school';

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

