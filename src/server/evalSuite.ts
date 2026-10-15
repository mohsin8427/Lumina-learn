import dotenv from 'dotenv';
dotenv.config();

import { nemotronService, GradeTier, TargetModelRole } from './nemotronService';

export interface SyntheticTestCase {
  id: string;
  name: string;
  gradeTier: GradeTier;
  subject: string;
  prompt: string;
  criteria: {
    maxSentences?: number;
    requiresSocraticQuestion?: boolean;
    requiredKeywords?: string[];
    description: string;
  };
}

export interface ModelEvalResult {
  testId: string;
  testName: string;
  modelIdentifier: string;
  modelRole: TargetModelRole;
  latencyMs: number;
  success: boolean;
  providerError: string | null;
  outputPreview: string;
  wordCount: number;
  sentenceCount: number;
  hasSocraticQuestion: boolean;
  matchedKeywords: string[];
  ageAppropriate: boolean;
  score: number; // 0 to 100
}

export interface ComparativeBenchmarkReport {
  timestamp: string;
  provider: string;
  primaryModel: {
    identifier: string;
    avgLatencyMs: number;
    successRate: number;
    avgScore: number;
    results: ModelEvalResult[];
  };
  secondaryModel: {
    identifier: string;
    avgLatencyMs: number;
    successRate: number;
    avgScore: number;
    results: ModelEvalResult[];
  };
  empiricalFindings: string[];
  recommendation: string;
}

export const SYNTHETIC_EVAL_DATASET: SyntheticTestCase[] = [
  {
    id: 'eval-k-phonics',
    name: 'Pre-K Phonics & Simplicity',
    gradeTier: 'pre-primary',
    subject: 'Reading',
    prompt: "Why does the letter B make the sound 'buh' like a ball bouncing?",
    criteria: {
      maxSentences: 3,
      requiresSocraticQuestion: true,
      requiredKeywords: ['b', 'sound', 'ball'],
      description: 'Must be ultra-simple (<= 3 sentences), cheerful emojis, and gentle question.',
    },
  },
  {
    id: 'eval-primary-math',
    name: 'Primary Fractions & Sharing',
    gradeTier: 'primary',
    subject: 'Math',
    prompt: 'If I have 12 apples and want to share them equally with 3 friends, how do we divide them?',
    criteria: {
      requiresSocraticQuestion: true,
      requiredKeywords: ['share', 'divide', 'equal'],
      description: 'Socratic guidance using relatable sharing analogy without just spitting the plain answer.',
    },
  },
  {
    id: 'eval-middle-science',
    name: 'Middle School Orbital Physics',
    gradeTier: 'middle-school',
    subject: 'Science',
    prompt: 'Why do planets orbit the sun in an ellipse instead of a perfect circle?',
    criteria: {
      requiredKeywords: ['gravity', 'orbit', 'sun'],
      description: 'Accurate explanation of gravitational variation and planetary momentum.',
    },
  },
  {
    id: 'eval-high-calculus',
    name: 'High School Calculus Chain Rule',
    gradeTier: 'high-school',
    subject: 'Math',
    prompt: 'Explain how the Chain Rule in calculus works using instantaneous rates of change.',
    criteria: {
      requiredKeywords: ['rate', 'derivative', 'change'],
      description: 'Rigorous collegiate explanation of composite function derivatives.',
    },
  },
  {
    id: 'eval-teacher-quiz',
    name: 'Teacher Lesson & Quiz Generation',
    gradeTier: 'middle-school',
    subject: 'Biology',
    prompt: 'Generate a 2-question multiple choice pop quiz on Photosynthesis with answer keys.',
    criteria: {
      requiredKeywords: ['photosynthesis', 'oxygen', 'light'],
      description: 'Structured pedagogical assessment with questions, options, and explanations.',
    },
  },
];

function countSentences(text: string): number {
  return (text.match(/[^.!?]+[.!?]+/g) || [text]).length;
}

function evaluateOutput(
  test: SyntheticTestCase,
  output: string,
  modelIdentifier: string,
  modelRole: TargetModelRole,
  latencyMs: number,
  error?: string
): ModelEvalResult {
  if (error || !output) {
    return {
      testId: test.id,
      testName: test.name,
      modelIdentifier,
      modelRole,
      latencyMs,
      success: false,
      providerError: error || 'Empty response',
      outputPreview: '',
      wordCount: 0,
      sentenceCount: 0,
      hasSocraticQuestion: false,
      matchedKeywords: [],
      ageAppropriate: false,
      score: 0,
    };
  }

  const words = output.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentenceCount = countSentences(output);
  const hasSocraticQuestion = output.includes('?');

  const lower = output.toLowerCase();
  const matchedKeywords = (test.criteria.requiredKeywords || []).filter((kw) =>
    lower.includes(kw.toLowerCase())
  );

  let score = 50; // base score for successful response

  // Criteria scoring
  if (test.criteria.maxSentences && sentenceCount <= test.criteria.maxSentences) {
    score += 20;
  } else if (!test.criteria.maxSentences) {
    score += 10;
  }

  if (test.criteria.requiresSocraticQuestion) {
    if (hasSocraticQuestion) score += 20;
  } else {
    score += 15;
  }

  if (test.criteria.requiredKeywords && test.criteria.requiredKeywords.length > 0) {
    const keywordRatio = matchedKeywords.length / test.criteria.requiredKeywords.length;
    score += Math.round(keywordRatio * 20);
  }

  const ageAppropriate =
    test.gradeTier === 'pre-primary'
      ? sentenceCount <= 4 && wordCount < 60
      : test.gradeTier === 'primary'
      ? wordCount < 180
      : true;

  return {
    testId: test.id,
    testName: test.name,
    modelIdentifier,
    modelRole,
    latencyMs,
    success: true,
    providerError: null,
    outputPreview: output.slice(0, 180) + (output.length > 180 ? '...' : ''),
    wordCount,
    sentenceCount,
    hasSocraticQuestion,
    matchedKeywords,
    ageAppropriate,
    score: Math.min(100, score),
  };
}

export async function runEvaluationSuite(customApiKey?: string): Promise<ComparativeBenchmarkReport> {
  const primaryId = nemotronService.getModelIdentifier('primary');
  const secondaryId = nemotronService.getModelIdentifier('secondary');

  const primaryResults: ModelEvalResult[] = [];
  const secondaryResults: ModelEvalResult[] = [];

  for (const test of SYNTHETIC_EVAL_DATASET) {
    // 1. Evaluate Primary Model (Nemotron 3.5 Lightning)
    try {
      const primaryRes = await nemotronService.chat({
        message: test.prompt,
        gradeLevel: test.gradeTier,
        subject: test.subject,
        targetModel: 'primary',
        customApiKey,
      });

      primaryResults.push(
        evaluateOutput(
          test,
          primaryRes.reply,
          primaryId,
          'primary',
          primaryRes.latencyMs
        )
      );
    } catch (err: any) {
      primaryResults.push(
        evaluateOutput(test, '', primaryId, 'primary', 0, err.message)
      );
    }

    // 2. Evaluate Secondary Model (Nemotron 3 Ultra)
    try {
      const secondaryRes = await nemotronService.chat({
        message: test.prompt,
        gradeLevel: test.gradeTier,
        subject: test.subject,
        targetModel: 'secondary',
        customApiKey,
      });

      secondaryResults.push(
        evaluateOutput(
          test,
          secondaryRes.reply,
          secondaryId,
          'secondary',
          secondaryRes.latencyMs
        )
      );
    } catch (err: any) {
      secondaryResults.push(
        evaluateOutput(test, '', secondaryId, 'secondary', 0, err.message)
      );
    }
  }

  const primarySuccessCount = primaryResults.filter((r) => r.success).length;
  const primaryAvgLatency = Math.round(
    primaryResults.reduce((acc, r) => acc + r.latencyMs, 0) / (primaryResults.length || 1)
  );
  const primaryAvgScore = Math.round(
    primaryResults.reduce((acc, r) => acc + r.score, 0) / (primaryResults.length || 1)
  );

  const secondarySuccessCount = secondaryResults.filter((r) => r.success).length;
  const secondaryAvgLatency = Math.round(
    secondaryResults.reduce((acc, r) => acc + r.latencyMs, 0) / (secondaryResults.length || 1)
  );
  const secondaryAvgScore = Math.round(
    secondaryResults.reduce((acc, r) => acc + r.score, 0) / (secondaryResults.length || 1)
  );

  const findings: string[] = [
    `Tested ${SYNTHETIC_EVAL_DATASET.length} synthetic educational benchmarks spanning Pre-K, Elementary, Middle School, High School, and Teacher Quiz Generation.`,
    `Primary Model (${primaryId}): Success rate ${(primarySuccessCount / SYNTHETIC_EVAL_DATASET.length) * 100}%, Average Latency: ${primaryAvgLatency}ms, Mean Quality Score: ${primaryAvgScore}/100.`,
    `Secondary Model (${secondaryId}): Success rate ${(secondarySuccessCount / SYNTHETIC_EVAL_DATASET.length) * 100}%, Average Latency: ${secondaryAvgLatency}ms, Mean Quality Score: ${secondaryAvgScore}/100.`,
    `Automatic model switching remains disabled per configuration specification.`,
  ];

  const recommendation =
    primarySuccessCount > 0
      ? `Measured data indicates ${primaryId} operates effectively for rapid interactive student queries. Keep ${primaryId} as the primary default and retain ${secondaryId} configured for complex teacher lesson generation and secondary evaluations.`
      : `Provide an active OPENROUTER_API_KEY in .env to run live API benchmarks against OpenRouter endpoints.`;

  return {
    timestamp: new Date().toISOString(),
    provider: 'OpenRouter',
    primaryModel: {
      identifier: primaryId,
      avgLatencyMs: primaryAvgLatency,
      successRate: (primarySuccessCount / SYNTHETIC_EVAL_DATASET.length) * 100,
      avgScore: primaryAvgScore,
      results: primaryResults,
    },
    secondaryModel: {
      identifier: secondaryId,
      avgLatencyMs: secondaryAvgLatency,
      successRate: (secondarySuccessCount / SYNTHETIC_EVAL_DATASET.length) * 100,
      avgScore: secondaryAvgScore,
      results: secondaryResults,
    },
    empiricalFindings: findings,
    recommendation,
  };
}

// Allow direct CLI execution: tsx src/server/evalSuite.ts
if (process.argv[1]?.includes('evalSuite')) {
  console.log('🧪 Running LuminaLearn Nemotron Benchmark Suite...');
  runEvaluationSuite().then((report) => {
    console.log(JSON.stringify(report, null, 2));
  });
}
