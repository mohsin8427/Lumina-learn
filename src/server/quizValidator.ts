import { GradeTier } from './nemotronService';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[]; // exactly 4 options
  correctAnswerIndex: number; // 0, 1, 2, or 3
  explanation: string;
  curriculumStandard?: string;
}

export interface ValidatedQuiz {
  id: string;
  title: string;
  subject: string;
  gradeLevel: GradeTier;
  topic: string;
  questions: QuizQuestion[];
  isAIGenerated: boolean;
  isValidated: boolean;
  validationErrors: string[];
}

export interface QuizValidationResult {
  isValid: boolean;
  errors: string[];
  questionErrors: Record<number, string[]>;
  hasUniqueOptions: boolean;
  hasValidAnswerKeys: boolean;
  optionCompleteness: boolean;
  validatedQuestions: QuizQuestion[];
}

/**
 * Deterministically validates an AI-generated quiz against strict pedagogical and structural constraints.
 */
export function validateQuizStructure(rawQuiz: any): QuizValidationResult {
  const errors: string[] = [];
  const questionErrors: Record<number, string[]> = {};
  const validatedQuestions: QuizQuestion[] = [];

  let hasUniqueOptions = true;
  let hasValidAnswerKeys = true;
  let optionCompleteness = true;

  if (!rawQuiz || typeof rawQuiz !== 'object') {
    return {
      isValid: false,
      errors: ['Quiz data must be a valid JSON object.'],
      questionErrors: {},
      hasUniqueOptions: false,
      hasValidAnswerKeys: false,
      optionCompleteness: false,
      validatedQuestions: [],
    };
  }

  const rawQuestions = Array.isArray(rawQuiz.questions)
    ? rawQuiz.questions
    : Array.isArray(rawQuiz)
    ? rawQuiz
    : [];

  if (rawQuestions.length === 0) {
    errors.push('Quiz contains no questions.');
    return {
      isValid: false,
      errors,
      questionErrors: {},
      hasUniqueOptions: false,
      hasValidAnswerKeys: false,
      optionCompleteness: false,
      validatedQuestions: [],
    };
  }

  rawQuestions.forEach((q: any, idx: number) => {
    const qErrs: string[] = [];

    // 1. Question Structure
    if (!q.question || typeof q.question !== 'string' || q.question.trim().length < 8) {
      qErrs.push(`Question #${idx + 1} is missing valid prompt text (minimum 8 characters).`);
    }

    // 2. Options array check
    if (!Array.isArray(q.options) || q.options.length < 3 || q.options.length > 5) {
      qErrs.push(`Question #${idx + 1} must contain between 3 and 5 multiple choice options (standard is 4).`);
      optionCompleteness = false;
    } else {
      // 3. Option completeness: each option must be non-empty string
      const cleanOptions: string[] = [];
      const seenSet = new Set<string>();

      q.options.forEach((opt: any, optIdx: number) => {
        if (typeof opt !== 'string' || opt.trim().length === 0) {
          qErrs.push(`Question #${idx + 1}, option #${optIdx + 1} is empty or invalid.`);
          optionCompleteness = false;
        } else {
          const trimmed = opt.trim();
          cleanOptions.push(trimmed);

          // 4. Duplicate option detection
          const normalized = trimmed.toLowerCase();
          if (seenSet.has(normalized)) {
            qErrs.push(`Question #${idx + 1} contains duplicate option: "${trimmed}".`);
            hasUniqueOptions = false;
          }
          seenSet.add(normalized);
        }
      });

      // 5. Answer key correctness
      let targetIndex: number = -1;

      if (typeof q.correctAnswerIndex === 'number' && Number.isInteger(q.correctAnswerIndex)) {
        targetIndex = q.correctAnswerIndex;
      } else if (typeof q.correctAnswer === 'number' && Number.isInteger(q.correctAnswer)) {
        targetIndex = q.correctAnswer;
      } else if (typeof q.answerKey === 'string' || typeof q.correctAnswer === 'string') {
        const keyLetter = (q.answerKey || q.correctAnswer).trim().toUpperCase();
        const letterMap: Record<string, number> = { A: 0, B: 1, C: 2, D: 3, E: 4 };
        if (letterMap[keyLetter] !== undefined) {
          targetIndex = letterMap[keyLetter];
        } else {
          // Check if string matches option text exactly
          const textMatch = cleanOptions.findIndex(
            (opt) => opt.toLowerCase() === keyLetter.toLowerCase()
          );
          if (textMatch !== -1) {
            targetIndex = textMatch;
          }
        }
      }

      if (targetIndex < 0 || targetIndex >= cleanOptions.length) {
        qErrs.push(
          `Question #${idx + 1} has an invalid answer key index (${targetIndex}). Must be between 0 and ${cleanOptions.length - 1}.`
        );
        hasValidAnswerKeys = false;
      }

      // 6. Explanation completeness
      const explanation =
        typeof q.explanation === 'string' && q.explanation.trim().length >= 8
          ? q.explanation.trim()
          : `The correct answer is Option ${String.fromCharCode(65 + Math.max(0, targetIndex))}.`;

      if (qErrs.length === 0) {
        validatedQuestions.push({
          id: q.id || `q-${idx + 1}-${Date.now()}`,
          question: q.question.trim(),
          options: cleanOptions,
          correctAnswerIndex: targetIndex,
          explanation,
          curriculumStandard: q.curriculumStandard,
        });
      }
    }

    if (qErrs.length > 0) {
      questionErrors[idx + 1] = qErrs;
      errors.push(...qErrs);
    }
  });

  const isValid = errors.length === 0 && validatedQuestions.length === rawQuestions.length;

  return {
    isValid,
    errors,
    questionErrors,
    hasUniqueOptions,
    hasValidAnswerKeys,
    optionCompleteness,
    validatedQuestions,
  };
}

/**
 * Standard Verified Curriculum Fallback Quizzes for guaranteed uptime and zero hallucination.
 */
export const VERIFIED_CURRICULUM_QUIZZES: Record<string, ValidatedQuiz> = {
  'water-cycle-middle': {
    id: 'curriculum-water-cycle',
    title: 'Water Cycle & Earth Systems Pop Quiz',
    subject: 'Earth Science',
    gradeLevel: 'middle-school',
    topic: 'Water Cycle',
    isAIGenerated: false,
    isValidated: true,
    validationErrors: [],
    questions: [
      {
        id: 'wc-1',
        question: 'Which process occurs when solar thermal energy causes liquid water on Earth to transform into atmospheric water vapor?',
        options: ['Evaporation', 'Precipitation', 'Sublimation into ice', 'Surface runoff'],
        correctAnswerIndex: 0,
        explanation: 'Evaporation is the phase transition from liquid water to water vapor driven by solar heat energy.',
        curriculumStandard: 'NGSS MS-ESS2-4',
      },
      {
        id: 'wc-2',
        question: 'What phase change happens during condensation in cloud formation?',
        options: [
          'Solid ice directly transforms into carbon dioxide',
          'Water vapor cools and transitions into liquid water droplets',
          'Liquid water freezes into solid rock',
          'Groundwater seeps down into the aquifer',
        ],
        correctAnswerIndex: 1,
        explanation: 'Condensation occurs when ascending moist air cools, causing water vapor molecules to coalesce into liquid cloud droplets.',
        curriculumStandard: 'NGSS MS-ESS2-4',
      },
    ],
  },
  'fractions-primary': {
    id: 'curriculum-fractions-primary',
    title: 'Pizza Fractions & Equal Sharing',
    subject: 'Math',
    gradeLevel: 'primary',
    topic: 'Fractions',
    isAIGenerated: false,
    isValidated: true,
    validationErrors: [],
    questions: [
      {
        id: 'frac-1',
        question: 'If a whole pizza is sliced into 8 equal pieces, and Leo eats 3 slices, what fraction of the pizza did Leo eat?',
        options: ['3/8', '5/8', '8/3', '1/3'],
        correctAnswerIndex: 0,
        explanation: 'The denominator (8) represents the total equal parts, and the numerator (3) represents the parts eaten, making 3/8.',
        curriculumStandard: 'CCSS.MATH.CONTENT.3.NF.A.1',
      },
      {
        id: 'frac-2',
        question: 'Which of the following fractions is equivalent to one half (1/2)?',
        options: ['2/4', '1/3', '3/5', '4/6'],
        correctAnswerIndex: 0,
        explanation: '2/4 simplifies to 1/2 when dividing both the numerator and denominator by 2.',
        curriculumStandard: 'CCSS.MATH.CONTENT.3.NF.A.3',
      },
    ],
  },
  'photosynthesis-high': {
    id: 'curriculum-photosynthesis-high',
    title: 'Photosynthesis & Cellular Energetics',
    subject: 'Biology',
    gradeLevel: 'high-school',
    topic: 'Photosynthesis',
    isAIGenerated: false,
    isValidated: true,
    validationErrors: [],
    questions: [
      {
        id: 'photo-1',
        question: 'Where do the light-dependent reactions of photosynthesis specifically take place inside a plant cell?',
        options: [
          'Thylakoid membranes of the chloroplast',
          'Stroma matrix of the chloroplast',
          'Inner mitochondrial cristae',
          'Cytoplasm outside the chloroplast',
        ],
        correctAnswerIndex: 0,
        explanation: 'The light reactions take place in the thylakoid membranes where chlorophyll absorbs light to drive ATP and NADPH synthesis.',
        curriculumStandard: 'NGSS HS-LS1-5',
      },
      {
        id: 'photo-2',
        question: 'What are the two primary energetic products generated by the light reactions that power the Calvin Cycle?',
        options: [
          'ATP and NADPH',
          'Glucose and Oxygen',
          'NADH and FADH2',
          'Pyruvate and Acetyl-CoA',
        ],
        correctAnswerIndex: 0,
        explanation: 'The light-dependent reactions synthesize ATP (chemical energy) and NADPH (reducing power) to drive carbon fixation in the stroma.',
        curriculumStandard: 'NGSS HS-LS1-5',
      },
    ],
  },
};
