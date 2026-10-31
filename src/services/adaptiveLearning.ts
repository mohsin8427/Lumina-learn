import {
  Subject,
  GradeLevel,
  DifficultyLevel,
  ActivityAttemptRecord,
  TopicMasteryRecord,
  CurriculumTopic,
  ActivityRecommendation,
  MasteryStatus,
} from '../types';

/**
 * Deterministic Mastery Calculation Thresholds & Tuning Parameters
 */
export const MASTERY_CONFIG = {
  MIN_ATTEMPTS_REQUIRED: 2, // Minimum attempts before a topic can be classified beyond 'insufficient_data'
  WEIGHT_RECENT: 0.6, // Weight for the last 3 attempts
  WEIGHT_LIFETIME: 0.3, // Weight for total lifetime attempts
  HINT_PENALTY_RATE: 2.0, // Deduction of 2% per average hint used per attempt
  MAX_HINT_PENALTY: 15.0, // Maximum hint penalty capped at 15%
  CONSISTENCY_BONUS: 5.0, // +5% bonus if all 3 recent attempts scored >= 80%
  LEVELS: {
    NOVICE_MAX: 60, // 0 - 59%
    DEVELOPING_MAX: 75, // 60 - 74%
    PROFICIENT_MAX: 90, // 75 - 89%
    MASTERED_MIN: 90, // >= 90% (with at least 2 attempts and <= 1.0 avg hint)
  },
  DIFFICULTY_PROMOTION_SCORE: 85,
  DIFFICULTY_DEMOTION_SCORE: 60,
};

/**
 * Standard Curriculum Topic Hierarchy & Prerequisite Dependency Graph
 */
export const CURRICULUM_TOPICS: CurriculumTopic[] = [
  // --- KINDERGARTEN / PRE-PRIMARY ---
  {
    id: 'kg-counting',
    title: 'Star Bubble Counting (1-5)',
    subject: 'math',
    gradeLevel: 'pre-primary',
    prerequisites: [],
    description: 'Basic one-to-one number correspondence and sequence.',
    gameId: 'math-core',
    defaultDifficulty: 'explorer',
  },
  {
    id: 'kg-patterns',
    title: 'Number Patterns & Shapes',
    subject: 'math',
    gradeLevel: 'pre-primary',
    prerequisites: ['kg-counting'],
    description: 'Identifying repeating number sequences and spatial shapes.',
    gameId: 'math-core',
    defaultDifficulty: 'explorer',
  },
  {
    id: 'kg-phonics',
    title: 'Phonics & Letter Sounds',
    subject: 'english',
    gradeLevel: 'pre-primary',
    prerequisites: [],
    description: 'Auditory letter sound recognition and animal phonics.',
    gameId: 'reading-fluency',
    defaultDifficulty: 'explorer',
  },
  {
    id: 'kg-tracing',
    title: 'Alphabet Finger Tracing',
    subject: 'english',
    gradeLevel: 'pre-primary',
    prerequisites: ['kg-phonics'],
    description: 'Letter stroke formation and motor writing skills.',
    gameId: 'letter-tracing',
    defaultDifficulty: 'explorer',
  },
  {
    id: 'kg-plants',
    title: 'Plant Seeds & Sunlight',
    subject: 'science',
    gradeLevel: 'pre-primary',
    prerequisites: [],
    description: 'Basic needs of living plants: water, soil, and light.',
    gameId: 'science-lab',
    defaultDifficulty: 'explorer',
  },
  {
    id: 'kg-coding',
    title: 'Junior Robot Directional Steps',
    subject: 'coding',
    gradeLevel: 'pre-primary',
    prerequisites: [],
    description: 'Step-by-step directional sequencing commands.',
    gameId: 'coding-bot',
    defaultDifficulty: 'explorer',
  },

  // --- PRIMARY SCHOOL (GRADES 1-5) ---
  {
    id: 'pri-fractions',
    title: 'Fraction Pizza Slices & Halves',
    subject: 'math',
    gradeLevel: 'primary',
    prerequisites: [],
    description: 'Equal sharing, numerators, and denominators with pizza models.',
    gameId: 'math-core',
    defaultDifficulty: 'adventurer',
  },
  {
    id: 'pri-multiplication',
    title: 'Multiplication Tables & Mental Sprints',
    subject: 'math',
    gradeLevel: 'primary',
    prerequisites: ['pri-fractions'],
    description: 'Array grouping and rapid multiplication recalls.',
    gameId: 'math-core',
    defaultDifficulty: 'adventurer',
  },
  {
    id: 'pri-fluency',
    title: 'Chapter Reading Fluency & Pacing',
    subject: 'english',
    gradeLevel: 'primary',
    prerequisites: [],
    description: 'Synchronized read-aloud pacing with live WPM tracking.',
    gameId: 'reading-fluency',
    defaultDifficulty: 'adventurer',
  },
  {
    id: 'pri-photosynthesis',
    title: 'Plant Ecosystem & Photosynthesis',
    subject: 'science',
    gradeLevel: 'primary',
    prerequisites: [],
    description: 'Balancing sunlight, water, and CO2 in plant growth.',
    gameId: 'science-lab',
    defaultDifficulty: 'adventurer',
  },
  {
    id: 'pri-water-cycle',
    title: 'Water Cycle: Evaporation & Clouds',
    subject: 'science',
    gradeLevel: 'primary',
    prerequisites: ['pri-photosynthesis'],
    description: 'Phase changes, precipitation, and cloud formation.',
    gameId: 'science-lab',
    defaultDifficulty: 'adventurer',
  },
  {
    id: 'pri-coding-loops',
    title: 'Robo-Code Loops & Gem Pathfinder',
    subject: 'coding',
    gradeLevel: 'primary',
    prerequisites: [],
    description: 'Repeat loops, obstacle avoidance, and item collection.',
    gameId: 'coding-bot',
    defaultDifficulty: 'adventurer',
  },
  {
    id: 'pri-typing-speed',
    title: 'Keyboard Ninja 25+ WPM Sprint',
    subject: 'typing',
    gradeLevel: 'primary',
    prerequisites: [],
    description: 'Touch-typing accuracy and speed under falling words.',
    gameId: 'typing-sprint',
    defaultDifficulty: 'adventurer',
  },

  // --- MIDDLE SCHOOL (GRADES 6-8) ---
  {
    id: 'mid-fractions-ratios',
    title: 'Ratios, Proportions & Negative Numbers',
    subject: 'math',
    gradeLevel: 'middle-school',
    prerequisites: [],
    description: 'Comparing proportional quantities and integer operations.',
    gameId: 'math-core',
    defaultDifficulty: 'adventurer',
  },
  {
    id: 'mid-algebra-equations',
    title: 'Two-Step Algebraic Equations (ax + b = c)',
    subject: 'math',
    gradeLevel: 'middle-school',
    prerequisites: ['mid-fractions-ratios'],
    description: 'Balancing operations to isolate the variable.',
    gameId: 'math-core',
    defaultDifficulty: 'champion',
  },
  {
    id: 'mid-water-cycle',
    title: 'Atmospheric Water Cycle & Earth Systems',
    subject: 'science',
    gradeLevel: 'middle-school',
    prerequisites: [],
    description: 'Solar thermal energy, condensation, and groundwater aquifers.',
    gameId: 'science-lab',
    defaultDifficulty: 'champion',
  },
  {
    id: 'mid-circuits',
    title: 'Closed Circuits & Ohm’s Law',
    subject: 'science',
    gradeLevel: 'middle-school',
    prerequisites: ['mid-water-cycle'],
    description: 'Voltage, current, series vs parallel electron flows.',
    gameId: 'science-lab',
    defaultDifficulty: 'champion',
  },
  {
    id: 'mid-mars-rover',
    title: 'Jezero Crater Geological Analysis',
    subject: 'english',
    gradeLevel: 'middle-school',
    prerequisites: [],
    description: 'Scientific reading analysis of sediment layers on Mars.',
    gameId: 'reading-fluency',
    defaultDifficulty: 'champion',
  },
  {
    id: 'mid-coding-logic',
    title: 'Python Functions & Algorithms',
    subject: 'coding',
    gradeLevel: 'middle-school',
    prerequisites: [],
    description: 'Modular functions, conditional branches, and linear search.',
    gameId: 'coding-bot',
    defaultDifficulty: 'champion',
  },

  // --- HIGH SCHOOL (GRADES 9-12) ---
  {
    id: 'high-calculus-limits',
    title: 'Calculus: Limits & Derivatives',
    subject: 'math',
    gradeLevel: 'high-school',
    prerequisites: [],
    description: 'First principles definition of instantaneous rates of change.',
    gameId: 'math-core',
    defaultDifficulty: 'champion',
  },
  {
    id: 'high-chain-rule',
    title: 'Chain Rule for Composite Functions dy/dx',
    subject: 'math',
    gradeLevel: 'high-school',
    prerequisites: ['high-calculus-limits'],
    description: 'Continuous rate-multiplication dy/du * du/dx.',
    gameId: 'math-core',
    defaultDifficulty: 'champion',
  },
  {
    id: 'high-photosynthesis-energetics',
    title: 'Cellular Energetics: Light Reactions & Calvin Cycle',
    subject: 'science',
    gradeLevel: 'high-school',
    prerequisites: [],
    description: 'Thylakoid ATP/NADPH synthesis and carbon fixation in the stroma.',
    gameId: 'science-lab',
    defaultDifficulty: 'champion',
  },
  {
    id: 'high-quantum-comms',
    title: 'Quantum Entanglement & Information Theory',
    subject: 'english',
    gradeLevel: 'high-school',
    prerequisites: [],
    description: 'Analyzing high-level collegiate research abstracts and syntax.',
    gameId: 'reading-fluency',
    defaultDifficulty: 'champion',
  },
  {
    id: 'high-algorithms-complexity',
    title: 'Algorithmic Complexity & Big-O Notation',
    subject: 'coding',
    gradeLevel: 'high-school',
    prerequisites: [],
    description: 'Binary search O(log n), hash map lookups, and recursive trees.',
    gameId: 'coding-bot',
    defaultDifficulty: 'champion',
  },
];

/**
 * Pre-seeded Historical Benchmark Records (Explicitly labeled as Demo Data)
 */
export const INITIAL_ACTIVITY_RECORDS: ActivityAttemptRecord[] = [
  // Leo Chen (Kindergarten) Demo Records
  {
    id: 'demo-att-leo-1',
    studentId: 'student-leo',
    subject: 'math',
    topic: 'Star Bubble Counting (1-5)',
    gradeLevel: 'pre-primary',
    activityType: 'interactive_game',
    totalQuestions: 5,
    correctAnswers: 5,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 65,
    timestamp: '2026-10-20T10:30:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-leo-2',
    studentId: 'student-leo',
    subject: 'math',
    topic: 'Star Bubble Counting (1-5)',
    gradeLevel: 'pre-primary',
    activityType: 'interactive_game',
    totalQuestions: 5,
    correctAnswers: 4,
    score: 80,
    hintsUsed: 1,
    timeSpentSeconds: 75,
    timestamp: '2026-10-21T11:15:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-leo-3',
    studentId: 'student-leo',
    subject: 'english',
    topic: 'Phonics & Letter Sounds',
    gradeLevel: 'pre-primary',
    activityType: 'interactive_game',
    totalQuestions: 4,
    correctAnswers: 4,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 50,
    timestamp: '2026-10-22T09:40:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-leo-4',
    studentId: 'student-leo',
    subject: 'english',
    topic: 'Phonics & Letter Sounds',
    gradeLevel: 'pre-primary',
    activityType: 'interactive_game',
    totalQuestions: 4,
    correctAnswers: 4,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 45,
    timestamp: '2026-10-23T14:10:00.000Z',
    isDemoData: true,
  },

  // Maya Rodriguez (Primary) Demo Records
  {
    id: 'demo-att-maya-1',
    studentId: 'student-maya',
    subject: 'math',
    topic: 'Fraction Pizza Slices & Halves',
    gradeLevel: 'primary',
    activityType: 'interactive_game',
    totalQuestions: 5,
    correctAnswers: 5,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 110,
    timestamp: '2026-10-21T08:30:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-maya-2',
    studentId: 'student-maya',
    subject: 'math',
    topic: 'Fraction Pizza Slices & Halves',
    gradeLevel: 'primary',
    activityType: 'quiz',
    totalQuestions: 4,
    correctAnswers: 4,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 90,
    timestamp: '2026-10-22T10:15:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-maya-3',
    studentId: 'student-maya',
    subject: 'science',
    topic: 'Plant Ecosystem & Photosynthesis',
    gradeLevel: 'primary',
    activityType: 'interactive_game',
    totalQuestions: 5,
    correctAnswers: 4,
    score: 80,
    hintsUsed: 1,
    timeSpentSeconds: 125,
    timestamp: '2026-10-22T11:45:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-maya-4',
    studentId: 'student-maya',
    subject: 'science',
    topic: 'Plant Ecosystem & Photosynthesis',
    gradeLevel: 'primary',
    activityType: 'interactive_game',
    totalQuestions: 5,
    correctAnswers: 5,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 105,
    timestamp: '2026-10-23T15:20:00.000Z',
    isDemoData: true,
  },

  // Samir Patel (Middle School) Demo Records
  {
    id: 'demo-att-sam-1',
    studentId: 'student-sam',
    subject: 'math',
    topic: 'Ratios, Proportions & Negative Numbers',
    gradeLevel: 'middle-school',
    activityType: 'interactive_game',
    totalQuestions: 6,
    correctAnswers: 6,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 140,
    timestamp: '2026-10-21T13:00:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-sam-2',
    studentId: 'student-sam',
    subject: 'math',
    topic: 'Ratios, Proportions & Negative Numbers',
    gradeLevel: 'middle-school',
    activityType: 'quiz',
    totalQuestions: 5,
    correctAnswers: 5,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 120,
    timestamp: '2026-10-22T14:30:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-sam-3',
    studentId: 'student-sam',
    subject: 'science',
    topic: 'Atmospheric Water Cycle & Earth Systems',
    gradeLevel: 'middle-school',
    activityType: 'quiz',
    totalQuestions: 4,
    correctAnswers: 4,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 95,
    timestamp: '2026-10-23T09:10:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-sam-4',
    studentId: 'student-sam',
    subject: 'science',
    topic: 'Atmospheric Water Cycle & Earth Systems',
    gradeLevel: 'middle-school',
    activityType: 'interactive_game',
    totalQuestions: 4,
    correctAnswers: 4,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 85,
    timestamp: '2026-10-23T16:00:00.000Z',
    isDemoData: true,
  },

  // Elena Rostova (High School) Demo Records
  {
    id: 'demo-att-elena-1',
    studentId: 'student-elena',
    subject: 'math',
    topic: 'Calculus: Limits & Derivatives',
    gradeLevel: 'high-school',
    activityType: 'interactive_game',
    totalQuestions: 5,
    correctAnswers: 5,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 160,
    timestamp: '2026-10-20T16:00:00.000Z',
    isDemoData: true,
  },
  {
    id: 'demo-att-elena-2',
    studentId: 'student-elena',
    subject: 'math',
    topic: 'Calculus: Limits & Derivatives',
    gradeLevel: 'high-school',
    activityType: 'quiz',
    totalQuestions: 4,
    correctAnswers: 4,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 140,
    timestamp: '2026-10-21T17:30:00.000Z',
    isDemoData: true,
  },
];

export class AdaptiveLearningEngine {
  /**
   * Deterministically calculate mastery metrics for a single topic from recorded activity.
   */
  public calculateTopicMastery(
    records: ActivityAttemptRecord[],
    topicTitle: string,
    subject: Subject,
    gradeLevel: GradeLevel,
    currentDifficulty: DifficultyLevel = 'explorer'
  ): TopicMasteryRecord {
    // Filter and sanitize attempts for this specific topic and student context
    const matching = records
      .filter(
        (r) =>
          r.topic.toLowerCase().trim() === topicTitle.toLowerCase().trim() &&
          r.subject === subject
      )
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

    const attemptsCount = matching.length;
    const isAllDemo = matching.length > 0 && matching.every((r) => r.isDemoData);

    // INSUFFICIENT DATA RULE: Minimum attempts required is 2
    if (attemptsCount === 0) {
      return {
        topic: topicTitle,
        subject,
        gradeLevel,
        attemptsCount: 0,
        totalQuestions: 0,
        totalCorrect: 0,
        averageAccuracy: 0,
        recentAccuracy: 0,
        hintsUsedTotal: 0,
        masteryScore: 0,
        masteryLevel: 'insufficient_data',
        recommendedDifficulty: currentDifficulty,
        isDemoData: false,
      };
    }

    let totalQuestions = 0;
    let totalCorrect = 0;
    let hintsUsedTotal = 0;

    matching.forEach((r) => {
      totalQuestions += Math.max(1, r.totalQuestions);
      totalCorrect += Math.max(0, Math.min(r.totalQuestions, r.correctAnswers));
      hintsUsedTotal += Math.max(0, r.hintsUsed);
    });

    const averageAccuracy = Math.round((totalCorrect / Math.max(1, totalQuestions)) * 100);

    // Recent accuracy: last 3 attempts
    const recentSubset = matching.slice(-3);
    let recentQuestions = 0;
    let recentCorrect = 0;
    recentSubset.forEach((r) => {
      recentQuestions += Math.max(1, r.totalQuestions);
      recentCorrect += Math.max(0, Math.min(r.totalQuestions, r.correctAnswers));
    });
    const recentAccuracy = Math.round((recentCorrect / Math.max(1, recentQuestions)) * 100);

    // If fewer than MIN_ATTEMPTS_REQUIRED (2), return status insufficient_data
    if (attemptsCount < MASTERY_CONFIG.MIN_ATTEMPTS_REQUIRED) {
      return {
        topic: topicTitle,
        subject,
        gradeLevel,
        attemptsCount,
        totalQuestions,
        totalCorrect,
        averageAccuracy,
        recentAccuracy,
        hintsUsedTotal,
        masteryScore: Math.round(averageAccuracy * 0.5), // Tentative score only
        masteryLevel: 'insufficient_data',
        recommendedDifficulty: currentDifficulty,
        lastAttemptTimestamp: matching[matching.length - 1].timestamp,
        isDemoData: isAllDemo,
      };
    }

    // Formula execution:
    // 60% recent accuracy + 30% lifetime accuracy - hint penalties + consistency bonus
    const avgHintsPerAttempt = hintsUsedTotal / attemptsCount;
    const hintPenalty = Math.min(
      MASTERY_CONFIG.MAX_HINT_PENALTY,
      avgHintsPerAttempt * MASTERY_CONFIG.HINT_PENALTY_RATE
    );

    const isConsistent =
      recentSubset.length >= 2 &&
      recentSubset.every((r) => (r.correctAnswers / Math.max(1, r.totalQuestions)) >= 0.8);
    const consistencyBonus = isConsistent ? MASTERY_CONFIG.CONSISTENCY_BONUS : 0;

    const weightedScore =
      recentAccuracy * MASTERY_CONFIG.WEIGHT_RECENT +
      averageAccuracy * MASTERY_CONFIG.WEIGHT_LIFETIME -
      hintPenalty +
      consistencyBonus;

    const finalMasteryScore = Math.max(0, Math.min(100, Math.round(weightedScore)));

    // Categorize mastery level
    let masteryLevel: MasteryStatus = 'novice';
    if (finalMasteryScore >= MASTERY_CONFIG.LEVELS.MASTERED_MIN && avgHintsPerAttempt <= 1.0) {
      masteryLevel = 'mastered';
    } else if (finalMasteryScore >= MASTERY_CONFIG.LEVELS.DEVELOPING_MAX) {
      masteryLevel = 'proficient';
    } else if (finalMasteryScore >= MASTERY_CONFIG.LEVELS.NOVICE_MAX) {
      masteryLevel = 'developing';
    } else {
      masteryLevel = 'novice';
    }

    // Deterministic Difficulty Adaptation
    let recommendedDifficulty: DifficultyLevel = currentDifficulty;
    if (
      finalMasteryScore >= MASTERY_CONFIG.DIFFICULTY_PROMOTION_SCORE &&
      recentAccuracy >= MASTERY_CONFIG.DIFFICULTY_PROMOTION_SCORE
    ) {
      // Promote
      if (currentDifficulty === 'explorer') recommendedDifficulty = 'adventurer';
      else if (currentDifficulty === 'adventurer') recommendedDifficulty = 'champion';
    } else if (
      finalMasteryScore < MASTERY_CONFIG.DIFFICULTY_DEMOTION_SCORE &&
      attemptsCount >= 2
    ) {
      // Demote
      if (currentDifficulty === 'champion') recommendedDifficulty = 'adventurer';
      else if (currentDifficulty === 'adventurer') recommendedDifficulty = 'explorer';
    }

    return {
      topic: topicTitle,
      subject,
      gradeLevel,
      attemptsCount,
      totalQuestions,
      totalCorrect,
      averageAccuracy,
      recentAccuracy,
      hintsUsedTotal,
      masteryScore: finalMasteryScore,
      masteryLevel,
      recommendedDifficulty,
      lastAttemptTimestamp: matching[matching.length - 1].timestamp,
      isDemoData: isAllDemo,
    };
  }

  /**
   * Computes topic masteries across all curriculum topics for a specific student and grade level.
   */
  public getStudentMasterySummary(
    studentId: string,
    gradeLevel: GradeLevel,
    records: ActivityAttemptRecord[]
  ): {
    topicMasteries: TopicMasteryRecord[];
    subjectMasteryScores: Record<Subject, number>;
    adaptiveDifficulties: Record<Subject, DifficultyLevel>;
    totalRealAttempts: number;
    totalDemoAttempts: number;
  } {
    const studentRecords = records.filter((r) => r.studentId === studentId);
    const relevantTopics = CURRICULUM_TOPICS.filter((t) => t.gradeLevel === gradeLevel);

    const topicMasteries: TopicMasteryRecord[] = relevantTopics.map((topic) => {
      return this.calculateTopicMastery(
        studentRecords,
        topic.title,
        topic.subject,
        topic.gradeLevel,
        topic.defaultDifficulty
      );
    });

    const subjects: Subject[] = ['math', 'english', 'science', 'coding', 'typing'];
    const subjectMasteryScores: Record<Subject, number> = {
      math: 0,
      english: 0,
      science: 0,
      coding: 0,
      typing: 0,
    };
    const adaptiveDifficulties: Record<Subject, DifficultyLevel> = {
      math: 'explorer',
      english: 'explorer',
      science: 'explorer',
      coding: 'explorer',
      typing: 'explorer',
    };

    subjects.forEach((sub) => {
      const subTopics = topicMasteries.filter((tm) => tm.subject === sub);
      const withData = subTopics.filter((tm) => tm.masteryLevel !== 'insufficient_data');

      if (withData.length > 0) {
        const sum = withData.reduce((acc, curr) => acc + curr.masteryScore, 0);
        subjectMasteryScores[sub] = Math.round(sum / withData.length);
        // Use the highest recommended difficulty among active topics
        adaptiveDifficulties[sub] = withData[withData.length - 1].recommendedDifficulty;
      } else {
        // Fallback default
        subjectMasteryScores[sub] = 50;
        adaptiveDifficulties[sub] = 'explorer';
      }
    });

    const totalRealAttempts = studentRecords.filter((r) => !r.isDemoData).length;
    const totalDemoAttempts = studentRecords.filter((r) => r.isDemoData).length;

    return {
      topicMasteries,
      subjectMasteryScores,
      adaptiveDifficulties,
      totalRealAttempts,
      totalDemoAttempts,
    };
  }

  /**
   * Recommend next learning activity based on prerequisites, recorded mastery, and grade level.
   */
  public getNextActivityRecommendations(
    studentId: string,
    gradeLevel: GradeLevel,
    subjectFilter?: Subject,
    records: ActivityAttemptRecord[] = []
  ): ActivityRecommendation[] {
    const studentRecords = records.filter((r) => r.studentId === studentId);
    let topics = CURRICULUM_TOPICS.filter((t) => t.gradeLevel === gradeLevel);

    if (subjectFilter) {
      topics = topics.filter((t) => t.subject === subjectFilter);
    }

    const recommendations: ActivityRecommendation[] = [];

    // Pre-calculate mastery status for all topics to verify prerequisites
    const masteryMap = new Map<string, TopicMasteryRecord>();
    topics.forEach((t) => {
      const tm = this.calculateTopicMastery(
        studentRecords,
        t.title,
        t.subject,
        t.gradeLevel,
        t.defaultDifficulty
      );
      masteryMap.set(t.id, tm);
    });

    for (const topic of topics) {
      const tm = masteryMap.get(topic.id)!;

      // 1. Check prerequisites satisfaction
      let prerequisitesMet = true;
      let missingPrereqTitle = '';

      for (const prereqId of topic.prerequisites) {
        const prereqRecord = masteryMap.get(prereqId);
        if (!prereqRecord || prereqRecord.masteryScore < 75) {
          prerequisitesMet = false;
          const prereqTopic = CURRICULUM_TOPICS.find((ct) => ct.id === prereqId);
          missingPrereqTitle = prereqTopic ? prereqTopic.title : prereqId;
          break;
        }
      }

      // Order of Recommendation:
      // Priority A: REINFORCEMENT (attempts >= 2 but accuracy < 70%)
      if (tm.attemptsCount >= 2 && tm.recentAccuracy < 70) {
        recommendations.push({
          topicId: topic.id,
          topicTitle: topic.title,
          subject: topic.subject,
          gradeLevel: topic.gradeLevel,
          activityType: 'practice',
          gameId: topic.gameId,
          difficulty: tm.recommendedDifficulty,
          reason: `Reinforce concepts: Recent accuracy was ${tm.recentAccuracy}%. Extra practice builds mastery!`,
          type: 'reinforcement',
          isReady: true,
          currentMasteryScore: tm.masteryScore,
        });
        continue;
      }

      // Priority B: PREREQUISITE PROGRESSION (Prerequisites met & not yet mastered)
      if (prerequisitesMet && tm.masteryScore < 85) {
        const reason =
          topic.prerequisites.length > 0
            ? `Prerequisites completed! Ready to advance in ${topic.title}.`
            : `Core foundation topic for ${topic.subject.toUpperCase()} at your grade level.`;

        recommendations.push({
          topicId: topic.id,
          topicTitle: topic.title,
          subject: topic.subject,
          gradeLevel: topic.gradeLevel,
          activityType: tm.attemptsCount === 0 ? 'interactive_game' : 'quiz',
          gameId: topic.gameId,
          difficulty: tm.recommendedDifficulty,
          reason,
          type: 'prerequisite_progression',
          isReady: true,
          currentMasteryScore: tm.masteryScore,
        });
        continue;
      }

      // Priority C: ADVANCED CHALLENGE (Already mastered >= 85%)
      if (prerequisitesMet && tm.masteryScore >= 85) {
        recommendations.push({
          topicId: topic.id,
          topicTitle: topic.title,
          subject: topic.subject,
          gradeLevel: topic.gradeLevel,
          activityType: 'quiz',
          gameId: topic.gameId,
          difficulty: 'champion',
          reason: `High mastery achieved (${tm.masteryScore}%)! Tackle the Champion Speed Quiz.`,
          type: 'challenge',
          isReady: true,
          currentMasteryScore: tm.masteryScore,
        });
        continue;
      }

      // Locked: Prerequisites not yet met
      if (!prerequisitesMet) {
        recommendations.push({
          topicId: topic.id,
          topicTitle: topic.title,
          subject: topic.subject,
          gradeLevel: topic.gradeLevel,
          activityType: 'practice',
          gameId: topic.gameId,
          difficulty: topic.defaultDifficulty,
          reason: `Complete prerequisite topic "${missingPrereqTitle}" (75%+ score required) to unlock.`,
          type: 'prerequisite_progression',
          isReady: false,
          currentMasteryScore: tm.masteryScore,
        });
      }
    }

    // Sort: Ready items first, then Reinforcement, then Progression, then Challenge
    const typePriority: Record<string, number> = {
      reinforcement: 1,
      prerequisite_progression: 2,
      introductory: 3,
      challenge: 4,
    };

    return recommendations.sort((a, b) => {
      if (a.isReady && !b.isReady) return -1;
      if (!a.isReady && b.isReady) return 1;
      return (typePriority[a.type] || 5) - (typePriority[b.type] || 5);
    });
  }
}

export const adaptiveLearningEngine = new AdaptiveLearningEngine();
