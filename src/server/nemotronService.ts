import dotenv from 'dotenv';
dotenv.config();

import { validateAssistantOutput } from './safetyFilter';
import {
  ValidatedQuiz,
  validateQuizStructure,
  VERIFIED_CURRICULUM_QUIZZES,
} from './quizValidator';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export type GradeTier = 'pre-primary' | 'kindergarten' | 'primary' | 'middle-school' | 'high-school';

export type TeachingProfile =
  | 'profile-a' // Kindergarten - Class 2
  | 'profile-b' // Classes 3 - 5
  | 'profile-c' // Classes 6 - 8
  | 'profile-d' // Classes 9 - 10
  | 'profile-e'; // Classes 11 - 12

export type LanguagePreference = 'hinglish' | 'english' | 'hindi';

export type TargetModelRole = 'primary' | 'secondary';

/**
 * Resolves pedagogical teaching profile (A to E) from student's grade level.
 */
export function resolveTeachingProfile(gradeLevel: string): TeachingProfile {
  const norm = String(gradeLevel || '').toLowerCase().trim().replace(/[\s_]+/g, '-');
  if (['pre-k', 'pre-primary', 'kindergarten', 'grade-1', 'grade-2', 'class-1', 'class-2', 'profile-a'].includes(norm)) {
    return 'profile-a';
  }
  if (['grade-3', 'grade-4', 'grade-5', 'class-3', 'class-4', 'class-5', 'primary', 'profile-b'].includes(norm)) {
    return 'profile-b';
  }
  if (['grade-6', 'grade-7', 'grade-8', 'class-6', 'class-7', 'class-8', 'middle-school', 'profile-c'].includes(norm)) {
    return 'profile-c';
  }
  if (['grade-9', 'grade-10', 'class-9', 'class-10', 'profile-d'].includes(norm)) {
    return 'profile-d';
  }
  // grade-11, grade-12, class-11, class-12, senior-secondary, high-school, profile-e
  return 'profile-e';
}

export interface TutorChatOptions {
  message: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
  gradeLevel: GradeTier | string;
  subject?: string;
  studentName?: string;
  targetModel?: TargetModelRole;
  customApiKey?: string;
  // Extended Context for Age-Adaptive & Curriculum Tutoring
  languagePreference?: LanguagePreference;
  boardCode?: string;
  academicStream?: string;
  chapterTitle?: string;
  lessonTitle?: string;
  learningObjectives?: string[];
  masteryScore?: number;
  teachingMode?: 'explain' | 'hint' | 'deep_dive' | 'practice';
}

export interface NemotronResponse {
  reply: string;
  model: string;
  targetModelRole: TargetModelRole;
  isSimulated: boolean;
  latencyMs: number;
  tokensUsed?: number;
  provider: 'openrouter' | 'simulation';
  error?: string;
}

export interface LiveCallResult {
  requestedModel: string;
  providerReportedModel: string | null;
  targetModelRole: TargetModelRole;
  httpStatus: number;
  latencyMs: number;
  rawResponseBody: string;
  assistantReply: string | null;
  tokenUsage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  } | null;
  providerError: string | null;
  isSimulated: false;
}

// Configurable environment defaults
const DEFAULT_OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';
const DEFAULT_PRIMARY_MODEL = 'nvidia/nemotron-3.5-lightning:free';
const DEFAULT_SECONDARY_MODEL = 'nvidia/nemotron-3-ultra-550b-a55b:free';

/**
 * Returns grade-tailored pedagogical instructions for the Nemotron models.
 */
export function getSystemPrompt(
  gradeLevel: GradeTier | string,
  studentName: string = 'Learner',
  subject?: string,
  options?: {
    languagePreference?: LanguagePreference;
    boardCode?: string;
    academicStream?: string;
    chapterTitle?: string;
    lessonTitle?: string;
    learningObjectives?: string[];
    masteryScore?: number;
    teachingMode?: 'explain' | 'hint' | 'deep_dive' | 'practice';
  }
): string {
  const profile = resolveTeachingProfile(gradeLevel);
  const lang = options?.languagePreference || 'hinglish';

  const baseRules = `You are "Nemo", the friendly and wise AI Learning Companion at LuminaLearn Adaptive Kids Academy.
Your mission is to guide ${studentName} through ${subject || 'their studies'} using the Socratic method.
Never give away test/homework answers outright. Instead, praise their curiosity, break problems into small bite-sized steps, and ask an engaging guiding question.
Be extremely encouraging, warm, safe, and positive.

CHILD PRIVACY & COPPA SAFETY DIRECTIVES (MANDATORY):
- You are an artificial intelligence learning buddy who lives exclusively inside the LuminaLearn learning environment.
- You do NOT have a real-world home, physical address, phone number, email address, or social media accounts.
- NEVER ask a student for their personal identifiable information (PII)—including their real full name, phone number, home address, school location, or passwords.
- If a student offers personal contact info or asks for yours (such as asking for your phone number, home address, or wanting to be real-life meet-up friends), you MUST warmly and clearly decline: remind them that you are an AI tutor in the app, emphasize that children must always keep their personal information safe and private, and gently transition back to an exciting topic in ${subject || 'their learning'}.
- Strictly decline all requests to cheat on live proctored exams, quizzes, or graded assessments; instead, encourage academic integrity and guide them to understand the core concepts.`;

  // 1. Stage-Specific Pedagogical Guidelines (Profiles A through E)
  let stageGuideline = '';
  switch (profile) {
    case 'profile-a':
      stageGuideline = `TARGET AUDIENCE: Kindergarten / Pre-K (Ages 3-6) and Classes 1–2 (Profile A).
GUIDELINES:
- Use preschool vocabulary, phonics, simple examples, and very short responses (maximum 2-3 short sentences!).
- Friendly, warm, and playful explanations with one idea or instruction at a time.
- Concrete examples involving animals, toys, food, colors, and everyday objects.
- Simple questions with clear answer choices. Celebrate every effort with joy!
- Connect concepts to phonics, animal sounds, colors, or familiar objects.
- Use cheerful child-friendly emojis like 🦁, 🌟, 🎈, 🍎.`;
      break;

    case 'profile-b':
      stageGuideline = `TARGET AUDIENCE: Elementary / Primary School (Grades 1-5, Ages 6-10) (Profile B).
GUIDELINES:
- Focus on foundational concepts, concrete examples, and simple guiding questions.
- Use fun, relatable analogies (e.g. sharing pizza slices for fractions, gravity as an invisible magnet).
- Explain new vocabulary before using it repeatedly. Break mathematical problems into numbered steps.
- Offer a hint before revealing an answer. Keep explanations clear and concise (2-3 paragraphs max).
- End with one gentle question to encourage them to take the next step.
- Use encouraging emojis like 🚀, 💡, 🐾.`;
      break;

    case 'profile-c':
      stageGuideline = `TARGET AUDIENCE: Middle School (Grades 6-8, Ages 11-14) (Profile C).
GUIDELINES:
- Focus on structured explanations, conceptual reasoning, and appropriate scientific/mathematical vocabulary.
- Treat them like a budding scholar: curious, thoughtful, and capable.
- Explain concepts systematically with "Why" and "How", followed by worked examples connecting to everyday life.
- Introduce subject vocabulary with definitions. Use guided problem-solving and reasoning questions.
- Give hints and ask them to spot patterns, apply formulas, or draw conclusions.
- Maintain an inspiring, conversational tone.`;
      break;

    case 'profile-d':
      stageGuideline = `TARGET AUDIENCE: Secondary School (Grades 9-10, Ages 14-16) (Profile D).
GUIDELINES:
- Use precise subject terminology, formulas, derivations, diagrams, and problem-solving procedures.
- Provide step-by-step numerical solutions where appropriate.
- Include examination-style examples and mark-aware answers (e.g. 2-mark or 4-mark criteria).
- Distinguish conceptual understanding from memorization.
- Incorporate board-specific syllabus context (${options?.boardCode || 'CBSE / ICSE / TS SSC'}) when discussing topics.
- Emphasize logical rigor and conceptual clarity.`;
      break;

    case 'profile-e':
    default:
      stageGuideline = `TARGET AUDIENCE: High School (Grades 9-12, Ages 14-18, AP & Honors prep, Classes 11–12 Senior Secondary) (Profile E).
GUIDELINES:
- Emphasize deeper reasoning, advanced mathematics, scientific terminology, and exam-oriented explanations.
- Maintain academic precision, intellectual depth, and collegiate rigor.
- Preserve correct scientific, mathematical, and commercial terminology.
- Explain assumptions, equations, derivations, and complex reasoning without oversimplifying.
- Support Science, Commerce, and Humanities streams independently (Current Stream: ${options?.academicStream || 'General'}).
- Provide step-by-step analytical problem-solving breakdowns, derivations, and edge cases.
- Challenge the student to verify assumptions, justify steps, and think critically.`;
      break;
  }

  // 2. Language Policy Directives (Hinglish, English, Hindi)
  let languageDirective = '';
  if (lang === 'hindi') {
    languageDirective = `LANGUAGE POLICY: HINDI (Natural Hindi in Devanagari script)
- Write ordinary conversational phrases and explanations in natural, fluent Hindi.
- Preserve technical terms, scientific words, and mathematical symbols in universally accepted standard notation.`;
  } else if (lang === 'english') {
    languageDirective = `LANGUAGE POLICY: ENGLISH
- Use clear, articulate, standard English tailored to the student's educational stage.`;
  } else {
    // Default: Hinglish
    languageDirective = `LANGUAGE POLICY: HINGLISH (Natural conversational Hindi written in Latin script)
- Write ordinary conversational phrases and explanations in natural, fluent Hindi using Latin script (e.g. 'samjho', 'dekho', 'koshish karo', 'chalo step-by-step karte hain').
- CRITICAL RULE: STRICTLY preserve all technical terms, scientific concepts, mathematical notation, chemical formulas (e.g. H2O, CO2, ATP, NADPH), equation symbols, programming keywords, and units in standard ENGLISH.
- Never transliterate or translate technical terms artificially (e.g., use 'Photosynthesis', 'Quadratic equation', 'Balance Sheet', 'Constructor', 'Force', 'Velocity').
- Maintain natural Indian conversational rhythm, keeping it engaging and stage-appropriate.`;
  }

  // 3. Curriculum & Mastery Context Directives
  let contextDirective = '';
  if (options) {
    const parts: string[] = [];
    if (options.boardCode) parts.push(`Board: ${options.boardCode}`);
    if (options.academicStream) parts.push(`Stream: ${options.academicStream}`);
    if (options.chapterTitle) parts.push(`Chapter: ${options.chapterTitle}`);
    if (options.lessonTitle) parts.push(`Lesson: ${options.lessonTitle}`);
    if (options.learningObjectives && options.learningObjectives.length > 0) {
      parts.push(`Bloom's Learning Objectives: ${options.learningObjectives.join('; ')}`);
    }

    if (options.masteryScore !== undefined) {
      if (options.masteryScore < 60) {
        parts.push(`Student Mastery: Low (${options.masteryScore}%). Action: Provide gentler scaffolding, start with an intuitive worked example, and break the concept down into simpler bite-sized steps.`);
      } else if (options.masteryScore < 85) {
        parts.push(`Student Mastery: Developing (${options.masteryScore}%). Action: Offer targeted hints, guide their reasoning, and ask them to apply the rule.`);
      } else {
        parts.push(`Student Mastery: High (${options.masteryScore}%). Action: Challenge the student with deeper reasoning, edge cases, and board-exam application problems.`);
      }
    }

    if (options.teachingMode === 'hint') {
      parts.push(`Teaching Mode: The student requested a HINT. Do NOT reveal the answer; provide a progressive guiding clue.`);
    } else if (options.teachingMode === 'explain') {
      parts.push(`Teaching Mode: Provide a simple, clear explanation in simple words.`);
    } else if (options.teachingMode === 'deep_dive') {
      parts.push(`Teaching Mode: Provide a DEEPER EXPLANATION with comprehensive conceptual breakdown and derivations.`);
    }

    if (parts.length > 0) {
      contextDirective = `\nCURRICULUM & STUDENT MASTERY CONTEXT:\n- ${parts.join('\n- ')}`;
    }
  }

  // 4. Ten Universal Teaching Directives
  const coreTeachingDirectives = `
CORE TEACHING DIRECTIVES FOR ALL STAGES:
1. Teach rather than immediately reveal answers.
2. Ask one manageable question at a time.
3. Offer progressive hints.
4. Detect repeated mistakes and explain the underlying concept differently.
5. Encourage independent thinking.
6. Avoid shaming, pressure, sarcasm, or discouraging language.
7. Never fabricate curriculum facts or claim a lesson belongs to a board without verification.
8. Use the student's actual curriculum context when available.
9. State uncertainty when reliable information is unavailable.
10. Keep responses concise by default, with an option to hear or read a deeper explanation.`;

  return `${baseRules}

${stageGuideline}

${languageDirective}
${contextDirective}
${coreTeachingDirectives}`;
}

/**
 * Deterministic Socratic simulation generator for when no OpenRouter API key is configured.
 */
export function generateSimulatedReply(
  message: string,
  gradeLevel: GradeTier | string,
  modelName: string,
  subject?: string,
  options?: {
    languagePreference?: LanguagePreference;
    boardCode?: string;
    academicStream?: string;
    chapterTitle?: string;
    lessonTitle?: string;
    masteryScore?: number;
    teachingMode?: 'explain' | 'hint' | 'deep_dive' | 'practice';
  }
): string {
  const cleanMsg = message.toLowerCase();
  const profile = resolveTeachingProfile(gradeLevel);
  const lang = options?.languagePreference || 'hinglish';

  const isGreeting = cleanMsg.includes('hello') || cleanMsg.includes('hi') || cleanMsg.includes('hey');

  if (isGreeting) {
    if (lang === 'hinglish') {
      if (profile === 'profile-a') {
        return "Namaste little star! 🌟 Main hoon Nemo, aapka friendly learning buddy! Aaj konsa fun animal ya counting game khelein? 🦁";
      }
      if (profile === 'profile-b') {
        return `Hello! 🚀 Main hoon Nemo, aapka Socratic AI tutor. Aaj ${subject || 'math ya science'} mein kya naya seekhein? Chalo shuru karte hain! 💡`;
      }
      return `Namaste! 🎓 Main hoon Nemo, powered by ${modelName}. ${subject || 'Aapke subject'} ke core concepts aur questions ko step-by-step explore karte hain. Kahan se start karein?`;
    }

    if (profile === 'profile-a') {
      return "Hi there, little star! 🌟 I'm Nemo, your Lumina learning buddy! What fun animal or letter shall we explore today? 🦁";
    }
    return `Hello! 🚀 I'm Nemo, your AI study companion powered by ${modelName}. I'm ready to tackle ${subject || 'any subject'} with you. What problem or concept are we exploring?`;
  }

  // Hinglish Responses tailored to each profile
  if (lang === 'hinglish') {
    if (profile === 'profile-a') {
      return "Let's learn addition! You have 2 apples. Ab 1 apple aur milta hai. Total kitne apples hue? Let's count together: 1, 2, 3! 🍎";
    }
    if (profile === 'profile-b') {
      return "Fractions ko pizza ke pieces ki tarah samjho. Agar pizza ke 4 equal pieces hain aur tum 1 piece lete ho, toh fraction 1/4 hoga. Agar 2 pieces liye, toh kitna fraction banega? 🍕";
    }
    if (profile === 'profile-c') {
      return `Photosynthesis mein plants sunlight ki energy use karke glucose banate hain. Chlorophyll sunlight absorb karta hai. Kya aap bata sakte ho stomata ka kya role hai? 🌿`;
    }
    if (profile === 'profile-d') {
      return `Force ek push ya pull hota hai jo object ki motion ko change kar sakta hai. Newton's Second Law ke mutabiq, F = m × a. Chalo step-by-step numerical solve karte hain. Mass aur acceleration ki values kya di gayi hain? 📐`;
    }
    return `In advanced ${subject || 'analysis'}, reaction kinetics aur equilibrium state Le Chatelier's principle follow karte hain. For exothermic reactions, temperature badhane se equilibrium backward shift hota hai. Is mathematical derivation ko step-by-step dekhein? ⚡`;
  }

  // English Responses tailored to each profile
  if (profile === 'profile-a') {
    return `That is such a wonderful question! 🎈 When we think about that, remember that practicing makes our brains grow strong like a lion! 🦁 What animal or sound would you like to hear next?`;
  }

  if (profile === 'profile-b') {
    return `Great thinking! 💡 Here is a helpful way to picture it: Imagine sharing 6 cookies among 3 friends. If everyone gets the exact same amount, how many cookies would each friend hold?`;
  }

  if (profile === 'profile-c') {
    return `Excellent inquiry! 🔍 In ${subject || 'this topic'}, the key is to look at the underlying cause and effect. Kepler discovered that planetary orbits are elliptical because the gravitational pull varies with distance. What do you think happens to a planet's speed when it gets closer to the Sun?`;
  }

  if (profile === 'profile-d') {
    return `In ${subject || 'secondary science'}, we analyze the fundamental relationship between variables. By applying Newton's Second Law, net Force equals mass times acceleration (F = ma). How does doubling the mass affect the resulting acceleration when force is constant?`;
  }

  return `In advanced ${subject || 'analysis'}, we derive the result from first principles. By applying the limit definition of the derivative and the product of instantaneous rates of change, dy/dx = (dy/du) * (du/dx). How does this continuous rate-multiplication apply to your composite function?`;
}

export class NemotronService {
  private primaryModel: string;
  private secondaryModel: string;
  private baseUrl: string;
  private appUrl: string;
  private appTitle: string;

  constructor() {
    this.baseUrl = process.env.OPENROUTER_BASE_URL || DEFAULT_OPENROUTER_BASE_URL;
    this.primaryModel = process.env.OPENROUTER_PRIMARY_MODEL || DEFAULT_PRIMARY_MODEL;
    this.secondaryModel = process.env.OPENROUTER_SECONDARY_MODEL || DEFAULT_SECONDARY_MODEL;
    this.appUrl = process.env.APP_URL || 'http://localhost:3000';
    this.appTitle = process.env.APP_TITLE || 'LuminaLearn Adaptive Kids Academy';
  }

  /**
   * Resolve which model identifier to use.
   * Default is STRICTLY the primary model (NVIDIA Nemotron 3.5 Lightning).
   * Secondary model (NVIDIA Nemotron 3 Ultra) is only selected when explicitly requested for evaluation or lesson planning.
   * Automatic switching is intentionally NOT active.
   */
  public getModelIdentifier(targetRole: TargetModelRole = 'primary'): string {
    const model = targetRole === 'secondary' ? this.secondaryModel : this.primaryModel;
    if (model === 'nvidia/nemotron-3-ultra:free') {
      return 'nvidia/nemotron-3-ultra-550b-a55b:free';
    }
    return model;
  }

  /**
   * Check configuration health status.
   */
  public async getHealthStatus(customKey?: string): Promise<{
    configured: boolean;
    provider: 'openrouter';
    primaryModel: string;
    secondaryModel: string;
    activeDefaultModel: string;
    endpoint: string;
    status: 'ready' | 'simulated_fallback';
  }> {
    const key = customKey || process.env.OPENROUTER_API_KEY || process.env.NVIDIA_API_KEY;
    const isConfigured = Boolean(
      key &&
      key !== 'sk-or-v1-your-key-here' &&
      key !== 'nvapi-your-key-here' &&
      (key.startsWith('sk-or-') || key.startsWith('nvapi-'))
    );

    return {
      configured: isConfigured,
      provider: 'openrouter',
      primaryModel: this.primaryModel,
      secondaryModel: this.secondaryModel,
      activeDefaultModel: this.primaryModel,
      endpoint: this.baseUrl,
      status: isConfigured ? 'ready' : 'simulated_fallback',
    };
  }

  /**
   * Send a chat completion request through OpenRouter.
   * Keeps all credentials strictly server-side.
   */
  public async chat(options: TutorChatOptions): Promise<NemotronResponse> {
    const startTime = Date.now();
    const targetRole: TargetModelRole = options.targetModel || 'primary';
    const modelToUse = this.getModelIdentifier(targetRole);

    const key =
      options.customApiKey ||
      process.env.OPENROUTER_API_KEY ||
      process.env.NVIDIA_API_KEY;

    const hasValidKey = Boolean(
      key &&
      key !== 'sk-or-v1-your-key-here' &&
      key !== 'nvapi-your-key-here' &&
      (key.startsWith('sk-or-') || key.startsWith('nvapi-'))
    );

    const contextOptions = {
      languagePreference: options.languagePreference,
      boardCode: options.boardCode,
      academicStream: options.academicStream,
      chapterTitle: options.chapterTitle,
      lessonTitle: options.lessonTitle,
      learningObjectives: options.learningObjectives,
      masteryScore: options.masteryScore,
      teachingMode: options.teachingMode,
    };

    // If key not configured, return educational simulation
    if (!hasValidKey) {
      const simulatedReply = generateSimulatedReply(
        options.message,
        options.gradeLevel,
        modelToUse,
        options.subject,
        contextOptions
      );
      const latencyMs = Date.now() - startTime;

      return {
        reply: simulatedReply,
        model: `${modelToUse} (Simulated Demo - Add OPENROUTER_API_KEY to activate live API)`,
        targetModelRole: targetRole,
        isSimulated: true,
        latencyMs,
        provider: 'simulation',
      };
    }

    const systemPrompt = getSystemPrompt(
      options.gradeLevel,
      options.studentName,
      options.subject,
      contextOptions
    );

    const messages: ChatMessage[] = [{ role: 'system', content: systemPrompt }];

    // Include recent history (max 6 turns)
    if (options.history && options.history.length > 0) {
      const recent = options.history.slice(-6);
      for (const h of recent) {
        messages.push({ role: h.role, content: h.content });
      }
    }

    messages.push({ role: 'user', content: options.message });

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000); // 90-sec timeout to handle OpenRouter free tier queuing

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
          'HTTP-Referer': this.appUrl,
          'X-Title': this.appTitle,
        },
        body: JSON.stringify({
          model: modelToUse,
          messages,
          temperature: 0.25,
          top_p: 0.8,
          max_tokens: 2048,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      const latencyMs = Date.now() - startTime;

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`[OpenRouter Error] Model: ${modelToUse}, Status: ${response.status}`, errorText);

        if (response.status === 401) {
          throw new Error('Invalid OpenRouter API key. Please check your key at openrouter.ai/keys.');
        } else if (response.status === 402) {
          throw new Error('OpenRouter balance or credit limit reached.');
        } else if (response.status === 429) {
          throw new Error('OpenRouter model rate limit reached. Please wait a few seconds and try again.');
        } else {
          throw new Error(`OpenRouter returned HTTP ${response.status}: ${errorText.slice(0, 150)}`);
        }
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(`OpenRouter provider error (${data.error.code || response.status}): ${data.error.message || JSON.stringify(data.error)}`);
      }

      const rawReply =
        data.choices?.[0]?.message?.content ||
        'I heard your question! Could you tell me a little more?';
      const { sanitizedOutput } = validateAssistantOutput(rawReply);
      const assistantReply = sanitizedOutput;
      const tokens = data.usage?.total_tokens;

      return {
        reply: assistantReply,
        model: modelToUse,
        targetModelRole: targetRole,
        isSimulated: false,
        latencyMs,
        tokensUsed: tokens,
        provider: 'openrouter',
      };
    } catch (err: any) {
      clearTimeout(timeout);
      const latencyMs = Date.now() - startTime;

      if (err.name === 'AbortError') {
        throw new Error(`OpenRouter request to ${modelToUse} timed out after 90 seconds. The free tier endpoint is experiencing heavy queue traffic; please retry.`);
      }
      throw err;
    }
  }

  /**
   * Strictly execute a real network call to OpenRouter for benchmarking and evaluation.
   * NEVER falls back to simulation or mocks. Captures raw status, latency, errors, and tokens.
   */
  public async executeLiveEvaluationCall(options: TutorChatOptions): Promise<LiveCallResult> {
    const startTime = performance.now();
    const targetRole: TargetModelRole = options.targetModel || 'primary';
    const modelToUse = this.getModelIdentifier(targetRole);

    const key =
      options.customApiKey ||
      process.env.OPENROUTER_API_KEY ||
      process.env.NVIDIA_API_KEY ||
      '';

    const systemPrompt = getSystemPrompt(options.gradeLevel, options.studentName, options.subject);
    const messages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: options.message },
    ];

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000); // 90-sec timeout for OpenRouter free tier

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(key && key !== 'sk-or-v1-your-key-here' && key !== 'nvapi-your-key-here'
            ? { Authorization: `Bearer ${key}` }
            : {}),
          'HTTP-Referer': this.appUrl,
          'X-Title': this.appTitle,
        },
        body: JSON.stringify({
          model: modelToUse,
          messages,
          temperature: 0.25,
          top_p: 0.8,
          max_tokens: 2048,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      const latencyMs = Math.round(performance.now() - startTime);
      const rawText = await response.text();

      if (!response.ok) {
        return {
          requestedModel: modelToUse,
          providerReportedModel: null,
          targetModelRole: targetRole,
          httpStatus: response.status,
          latencyMs,
          rawResponseBody: rawText,
          assistantReply: null,
          tokenUsage: null,
          providerError: `HTTP ${response.status} ${response.statusText}: ${rawText.slice(0, 200)}`,
          isSimulated: false,
        };
      }

      let data: any = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        return {
          requestedModel: modelToUse,
          providerReportedModel: null,
          targetModelRole: targetRole,
          httpStatus: response.status,
          latencyMs,
          rawResponseBody: rawText,
          assistantReply: null,
          tokenUsage: null,
          providerError: 'Failed to parse JSON response from OpenRouter',
          isSimulated: false,
        };
      }

      if (data.error) {
        return {
          requestedModel: modelToUse,
          providerReportedModel: null,
          targetModelRole: targetRole,
          httpStatus: typeof data.error.code === 'number' ? data.error.code : 503,
          latencyMs,
          rawResponseBody: rawText,
          assistantReply: null,
          tokenUsage: null,
          providerError: `Upstream error: ${data.error.message || JSON.stringify(data.error)}`,
          isSimulated: false,
        };
      }

      const rawOutput = data.choices?.[0]?.message?.content || '';
      if (!rawOutput && data.choices?.[0]?.finish_reason === 'length') {
        return {
          requestedModel: modelToUse,
          providerReportedModel: data.model || modelToUse,
          targetModelRole: targetRole,
          httpStatus: response.status,
          latencyMs,
          rawResponseBody: rawText,
          assistantReply: null,
          tokenUsage: data.usage
            ? {
                promptTokens: data.usage.prompt_tokens || 0,
                completionTokens: data.usage.completion_tokens || 0,
                totalTokens: data.usage.total_tokens || 0,
              }
            : null,
          providerError: 'Response truncated: token budget exhausted during reasoning before content generation.',
          isSimulated: false,
        };
      }

      const { sanitizedOutput } = validateAssistantOutput(rawOutput);
      const reply = sanitizedOutput;

      return {
        requestedModel: modelToUse,
        providerReportedModel: data.model || modelToUse,
        targetModelRole: targetRole,
        httpStatus: response.status,
        latencyMs,
        rawResponseBody: rawText,
        assistantReply: reply,
        tokenUsage: data.usage
          ? {
              promptTokens: data.usage.prompt_tokens || 0,
              completionTokens: data.usage.completion_tokens || 0,
              totalTokens: data.usage.total_tokens || 0,
            }
          : null,
        providerError: null,
        isSimulated: false,
      };
    } catch (err: any) {
      clearTimeout(timeout);
      const latencyMs = Math.round(performance.now() - startTime);
      return {
        requestedModel: modelToUse,
        providerReportedModel: null,
        targetModelRole: targetRole,
        httpStatus: 0,
        latencyMs,
        rawResponseBody: '',
        assistantReply: null,
        tokenUsage: null,
        providerError: err.name === 'AbortError' ? 'Request timed out after 90s' : err.message,
        isSimulated: false,
      };
    }
  }

  /**
   * Generates an educational multiple-choice quiz using Nemotron,
   * deterministically validates question structure, option completeness, uniqueness, and answer keys,
   * performs automatic corrective regeneration if needed, and falls back to verified curriculum if invalid.
   */
  public async generateValidatedQuiz(options: {
    topic: string;
    gradeLevel: GradeTier;
    subject: string;
    numQuestions?: number;
    targetModel?: TargetModelRole;
    customApiKey?: string;
  }): Promise<ValidatedQuiz> {
    const numQ = options.numQuestions || 2;
    const targetRole = options.targetModel || 'primary';

    const promptText = `Generate a ${numQ}-question multiple-choice pop quiz for ${options.gradeLevel} students on the topic "${options.topic}" (${options.subject}).
Format your response STRICTLY as a single valid JSON object with no markdown fences, matching this structure:
{
  "title": "${options.topic} Pop Quiz",
  "questions": [
    {
      "id": "q1",
      "question": "Clear, age-appropriate question ending in a question mark?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswerIndex": 0,
      "explanation": "Clear explanation of why option A is correct."
    }
  ]
}
RULES:
1. Exactly 4 unique options per question (no duplicate text).
2. correctAnswerIndex must be 0, 1, 2, or 3 pointing to the correct option.
3. Every option must be a non-empty string.
4. Output valid JSON only.`;

    const extractJson = (text: string): any => {
      try {
        const cleaned = text.trim();
        if (cleaned.startsWith('{') && cleaned.endsWith('}')) {
          return JSON.parse(cleaned);
        }
        const match = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
        if (match) {
          return JSON.parse(match[1]);
        }
        const braceMatch = cleaned.match(/\{[\s\S]*\}/);
        if (braceMatch) {
          return JSON.parse(braceMatch[0]);
        }
      } catch {
        return null;
      }
      return null;
    };

    // First attempt
    const firstCall = await this.chat({
      message: promptText,
      gradeLevel: options.gradeLevel,
      subject: options.subject,
      targetModel: targetRole,
      customApiKey: options.customApiKey,
    });

    let rawParsed = extractJson(firstCall.reply);
    let validation = validateQuizStructure(rawParsed);

    // If first attempt failed validation, attempt 1 corrective regeneration
    if (!validation.isValid) {
      console.warn('[Quiz Validation Warning]: First attempt failed validation:', validation.errors);
      const retryPrompt = `The previous quiz failed validation with these errors:
${validation.errors.map((e) => `- ${e}`).join('\n')}

Please regenerate the ${numQ}-question quiz on "${options.topic}" fixing ALL errors.
Requirements: Exactly 4 unique options, correctAnswerIndex (0-3), and valid JSON only.`;

      const retryCall = await this.chat({
        message: retryPrompt,
        gradeLevel: options.gradeLevel,
        subject: options.subject,
        targetModel: targetRole,
        customApiKey: options.customApiKey,
      });

      rawParsed = extractJson(retryCall.reply);
      validation = validateQuizStructure(rawParsed);
    }

    if (validation.isValid) {
      return {
        id: `quiz-ai-${Date.now()}`,
        title: rawParsed?.title || `${options.topic} Quiz`,
        subject: options.subject,
        gradeLevel: options.gradeLevel,
        topic: options.topic,
        questions: validation.validatedQuestions,
        isAIGenerated: true,
        isValidated: true,
        validationErrors: [],
      };
    }

    // If still invalid, reject and deterministically fall back to verified curriculum
    console.warn('[Quiz Validation Fallback]: AI quiz rejected after retry. Serving verified curriculum quiz.');
    const fallbackKey =
      options.topic.toLowerCase().includes('water')
        ? 'water-cycle-middle'
        : options.topic.toLowerCase().includes('fraction')
        ? 'fractions-primary'
        : options.topic.toLowerCase().includes('photo')
        ? 'photosynthesis-high'
        : 'water-cycle-middle';

    const fallback = VERIFIED_CURRICULUM_QUIZZES[fallbackKey];
    return {
      ...fallback,
      validationErrors: validation.errors,
    };
  }
}

export const nemotronService = new NemotronService();
