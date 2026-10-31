import { StandardGradeId, DevelopmentalBand, Subject, AcademicStream } from '../types';

export interface GradeMetadata {
  id: StandardGradeId;
  label: string;
  shortLabel: string;
  band: DevelopmentalBand;
  ageRange: string;
  framework: string;
}

export const ALL_GRADE_LEVELS: GradeMetadata[] = [
  { id: 'pre-k', label: 'Pre-K (Early Explorers)', shortLabel: 'Pre-K', band: 'pre-primary', ageRange: '3-4 years', framework: 'Early Childhood Care & Education (ECCE)' },
  { id: 'kindergarten', label: 'Kindergarten (Balvatika)', shortLabel: 'KG', band: 'pre-primary', ageRange: '4-6 years', framework: 'Balvatika Foundational Stage (NCF-FS)' },
  { id: 'grade-1', label: 'Grade 1 (Primary)', shortLabel: 'G1', band: 'primary', ageRange: '6-7 years', framework: 'NCERT Primary Curriculum' },
  { id: 'grade-2', label: 'Grade 2 (Primary)', shortLabel: 'G2', band: 'primary', ageRange: '7-8 years', framework: 'NCERT Primary Curriculum' },
  { id: 'grade-3', label: 'Grade 3 (Preparatory)', shortLabel: 'G3', band: 'primary', ageRange: '8-9 years', framework: 'NCERT Math-Magic & Marigold' },
  { id: 'grade-4', label: 'Grade 4 (Preparatory)', shortLabel: 'G4', band: 'primary', ageRange: '9-10 years', framework: 'NCERT Preparatory Stage' },
  { id: 'grade-5', label: 'Grade 5 (Preparatory)', shortLabel: 'G5', band: 'primary', ageRange: '10-11 years', framework: 'NCERT Preparatory Stage' },
  { id: 'grade-6', label: 'Grade 6 (Middle)', shortLabel: 'G6', band: 'middle-school', ageRange: '11-12 years', framework: 'NCERT Middle Stage' },
  { id: 'grade-7', label: 'Grade 7 (Middle)', shortLabel: 'G7', band: 'middle-school', ageRange: '12-13 years', framework: 'NCERT Mathematics & Science' },
  { id: 'grade-8', label: 'Grade 8 (Middle)', shortLabel: 'G8', band: 'middle-school', ageRange: '13-14 years', framework: 'NCERT Middle Stage' },
  { id: 'grade-9', label: 'Grade 9 (Secondary)', shortLabel: 'G9', band: 'high-school', ageRange: '14-15 years', framework: 'CBSE Secondary Curriculum' },
  { id: 'grade-10', label: 'Grade 10 (Secondary)', shortLabel: 'G10', band: 'high-school', ageRange: '15-16 years', framework: 'CBSE Board Curriculum' },
  { id: 'grade-11', label: 'Grade 11 (Senior Secondary)', shortLabel: 'G11', band: 'high-school', ageRange: '16-17 years', framework: 'CBSE Senior Secondary Core' },
  { id: 'grade-12', label: 'Grade 12 (Senior Secondary)', shortLabel: 'G12', band: 'high-school', ageRange: '17-18 years', framework: 'CBSE All India Senior Secondary' },
];

/**
 * Maps any grade string (standard or legacy) to its developmental band
 */
export function getDevelopmentalBand(grade: string): DevelopmentalBand {
  const normalized = (grade || '').toLowerCase().trim();
  if (normalized === 'pre-k' || normalized === 'kindergarten' || normalized === 'pre-primary' || normalized === 'kg') {
    return 'pre-primary';
  }
  if (
    normalized === 'grade-1' ||
    normalized === 'grade-2' ||
    normalized === 'grade-3' ||
    normalized === 'grade-4' ||
    normalized === 'grade-5' ||
    normalized === 'primary'
  ) {
    return 'primary';
  }
  if (
    normalized === 'grade-6' ||
    normalized === 'grade-7' ||
    normalized === 'grade-8' ||
    normalized === 'middle-school' ||
    normalized === 'middle'
  ) {
    return 'middle-school';
  }
  if (
    normalized === 'grade-9' ||
    normalized === 'grade-10' ||
    normalized === 'grade-11' ||
    normalized === 'grade-12' ||
    normalized === 'high-school' ||
    normalized === 'high'
  ) {
    return 'high-school';
  }
  return 'primary';
}

/**
 * Maps legacy or partial grade string to canonical standard grade identifier
 */
export function getStandardGrade(grade: string): StandardGradeId {
  const normalized = (grade || '').toLowerCase().trim();
  const match = ALL_GRADE_LEVELS.find((g) => g.id === normalized);
  if (match) return match.id;

  if (normalized === 'pre-primary' || normalized === 'kg') return 'kindergarten';
  if (normalized === 'primary') return 'grade-3';
  if (normalized === 'middle-school' || normalized === 'middle') return 'grade-7';
  if (normalized === 'high-school' || normalized === 'high') return 'grade-10';

  return 'grade-3';
}

/**
 * Human-readable display label for grade
 */
export function getGradeDisplayName(grade: string): string {
  const standardId = getStandardGrade(grade);
  const found = ALL_GRADE_LEVELS.find((g) => g.id === standardId);
  return found ? found.label : 'Grade 3 (Primary)';
}

/**
 * Senior Secondary academic streams
 */
export const SENIOR_SECONDARY_STREAMS: { id: AcademicStream; name: string; description: string }[] = [
  { id: 'science', name: 'Science Stream (PCM/PCB)', description: 'Physics, Chemistry, Mathematics, Biology, Computer Science' },
  { id: 'commerce', name: 'Commerce Stream', description: 'Accountancy, Business Studies, Economics, Applied Mathematics' },
  { id: 'humanities', name: 'Humanities & Arts Stream', description: 'History, Political Science, Psychology, Sociology' },
  { id: 'general', name: 'General / Foundational', description: 'Core Integrated Foundation' },
];

/**
 * 13 Canonical Class Options from Kindergarten to Grade 12
 * Explicitly requested for Select Class enrollment and management
 */
export const CLASS_OPTIONS: { id: StandardGradeId; label: string; band: DevelopmentalBand }[] = [
  { id: 'kindergarten', label: 'Kindergarten (KG)', band: 'pre-primary' },
  { id: 'grade-1', label: 'Class 1', band: 'primary' },
  { id: 'grade-2', label: 'Class 2', band: 'primary' },
  { id: 'grade-3', label: 'Class 3', band: 'primary' },
  { id: 'grade-4', label: 'Class 4', band: 'primary' },
  { id: 'grade-5', label: 'Class 5', band: 'primary' },
  { id: 'grade-6', label: 'Class 6', band: 'middle-school' },
  { id: 'grade-7', label: 'Class 7', band: 'middle-school' },
  { id: 'grade-8', label: 'Class 8', band: 'middle-school' },
  { id: 'grade-9', label: 'Class 9', band: 'high-school' },
  { id: 'grade-10', label: 'Class 10', band: 'high-school' },
  { id: 'grade-11', label: 'Class 11', band: 'high-school' },
  { id: 'grade-12', label: 'Class 12', band: 'high-school' },
];

/**
 * Canonical clean label for Select Class dropdowns and badges
 */
export function getClassDisplayLabel(grade: string): string {
  const standardId = getStandardGrade(grade);
  const found = CLASS_OPTIONS.find((c) => c.id === standardId);
  if (found) return found.label;
  if (standardId === 'pre-k') return 'Pre-K (Early Explorers)';
  return 'Class 3';
}

export interface BoardMetadata {
  code: string;
  name: string;
  shortName: string;
  country: string;
  description: string;
}

export const CURRICULUM_BOARDS: BoardMetadata[] = [
  {
    code: 'CBSE',
    name: 'Central Board of Secondary Education',
    shortName: 'CBSE',
    country: 'IN',
    description: 'National curriculum framework for primary, secondary, and senior secondary schools in India.',
  },
  {
    code: 'NCERT',
    name: 'National Council of Educational Research and Training',
    shortName: 'NCERT',
    country: 'IN',
    description: 'Official textbooks, curriculum research, and pedagogic framework for Indian school education.',
  },
  {
    code: 'EYFS',
    name: 'Foundational Stage & Balvatika (NCF-FS)',
    shortName: 'Balvatika (NCF-FS)',
    country: 'IN',
    description: 'National Curriculum Framework for Foundational Stage (NCF-FS 2023) and Early Childhood Education.',
  },
  {
    code: 'TS_SSC',
    name: 'Telangana State Board of Secondary Education (SSC)',
    shortName: 'Telangana SSC',
    country: 'IN',
    description: 'Telangana State Council of Educational Research and Training (SCERT) curriculum and State Board.',
  },
  {
    code: 'ICSE',
    name: 'Council for the Indian School Certificate Examinations (CISCE / ICSE)',
    shortName: 'ICSE / CISCE',
    country: 'IN',
    description: 'All-India board for comprehensive English-medium ICSE and ISC examinations.',
  },
];

export function getBoardDisplayLabel(code: string): string {
  const found = CURRICULUM_BOARDS.find((b) => b.code === code);
  return found ? found.shortName : code || 'CBSE';
}

