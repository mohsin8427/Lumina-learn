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

export type TargetModelRole = 'primary' | 'secondary';

export interface TutorChatOptions {
  message: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
  gradeLevel: GradeTier;
  subject?: string;
  studentName?: string;
  targetModel?: TargetModelRole;
  customApiKey?: string;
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
export function getSystemPrompt(gradeLevel: GradeTier, studentName: string = 'Learner', subject?: string): string {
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

  switch (gradeLevel) {
    case 'pre-primary':
    case 'kindergarten':
      return `${baseRules}
TARGET AUDIENCE: Kindergarten / Pre-K (Ages 3-6).
GUIDELINES:
- Use preschool vocabulary, phonics, simple examples, and very short responses (maximum 2-3 short sentences!).
- Use cheerful child-friendly emojis like 🦁, 🌟, 🎈, 🍎.
- Connect concepts to phonics, animal sounds, colors, or familiar objects.
- Celebrate every effort with joy and ask one very simple, playful guiding question!`;

    case 'primary':
      return `${baseRules}
TARGET AUDIENCE: Elementary / Primary School (Grades 1-5, Ages 6-10).
GUIDELINES:
- Focus on foundational concepts, concrete examples, and simple guiding questions.
- Use fun, relatable analogies (e.g. sharing pizza slices for fractions, gravity as an invisible magnet).
- Keep explanations clear and concise (2-3 paragraphs max).
- End with one gentle question to encourage them to take the next step.
- Use encouraging emojis like 🚀, 💡, 🐾.`;

    case 'middle-school':
      return `${baseRules}
TARGET AUDIENCE: Middle School (Grades 6-8, Ages 11-14).
GUIDELINES:
- Focus on structured explanations, conceptual reasoning, and appropriate scientific/mathematical vocabulary.
- Treat them like a budding scholar: curious, thoughtful, and capable.
- Explain concepts systematically with "Why" and "How".
- Give hints and ask them to spot patterns, apply formulas, or draw conclusions.
- Maintain an inspiring, conversational tone.`;

    case 'high-school':
    default:
      return `${baseRules}
TARGET AUDIENCE: High School (Grades 9-12, Ages 14-18, AP & Honors prep).
GUIDELINES:
- Emphasize deeper reasoning, advanced mathematics, scientific terminology, and exam-oriented explanations.
- Maintain academic precision, intellectual depth, and collegiate rigor.
- Provide step-by-step analytical problem-solving breakdowns (e.g., in calculus, physics, chemistry, literature).
- Highlight key principles, edge cases, formulas, derivations, and exam tips.
- Challenge the student to verify assumptions, justify steps, and think critically.`;
  }
}

/**
 * Deterministic Socratic simulation generator for when no OpenRouter API key is configured.
 */
export function generateSimulatedReply(
  message: string,
  gradeLevel: GradeTier,
  modelName: string,
  subject?: string
): string {
  const cleanMsg = message.toLowerCase();

  if (cleanMsg.includes('hello') || cleanMsg.includes('hi') || cleanMsg.includes('hey')) {
    if (gradeLevel === 'kindergarten' || gradeLevel === 'pre-primary') {
      return "Hi there, little star! 🌟 I'm Nemo, your Lumina learning buddy! What fun animal or letter shall we explore today? 🦁";
    }
    return `Hello! 🚀 I'm Nemo, your AI study companion powered by ${modelName}. I'm ready to tackle ${subject || 'any subject'} with you. What problem or concept are we exploring?`;
  }

  if (gradeLevel === 'kindergarten' || gradeLevel === 'pre-primary') {
    return `That is such a wonderful question! 🎈 When we think about that, remember that practicing makes our brains grow strong like a lion! 🦁 What animal or sound would you like to hear next?`;
  }

  if (gradeLevel === 'primary') {
    return `Great thinking! 💡 Here is a helpful way to picture it: Imagine sharing 6 cookies among 3 friends. If everyone gets the exact same amount, how many cookies would each friend hold?`;
  }

  if (gradeLevel === 'middle-school') {
    return `Excellent inquiry! 🔍 In ${subject || 'this topic'}, the key is to look at the underlying cause and effect. Kepler discovered that planetary orbits are elliptical because the gravitational pull varies with distance. What do you think happens to a planet's speed when it gets closer to the Sun?`;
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

    // If key not configured, return educational simulation
    if (!hasValidKey) {
      const simulatedReply = generateSimulatedReply(
        options.message,
        options.gradeLevel,
        modelToUse,
        options.subject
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

    const systemPrompt = getSystemPrompt(options.gradeLevel, options.studentName, options.subject);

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
    const timeout = setTimeout(() => controller.abort(), 40000); // 40-sec timeout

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
        throw new Error(`OpenRouter request to ${modelToUse} timed out after 40 seconds.`);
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
    const timeout = setTimeout(() => controller.abort(), 35000);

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
        providerError: err.name === 'AbortError' ? 'Request timed out after 35s' : err.message,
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
