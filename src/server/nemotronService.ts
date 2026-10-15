import dotenv from 'dotenv';
dotenv.config();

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

// Configurable environment defaults
const DEFAULT_OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';
const DEFAULT_PRIMARY_MODEL = 'nvidia/nemotron-3.5-lightning:free';
const DEFAULT_SECONDARY_MODEL = 'nvidia/nemotron-3-ultra:free';

/**
 * Returns grade-tailored pedagogical instructions for the Nemotron models.
 */
export function getSystemPrompt(gradeLevel: GradeTier, studentName: string = 'Learner', subject?: string): string {
  const baseRules = `You are "Nemo", the friendly and wise AI Learning Companion at LuminaLearn Adaptive Kids Academy.
Your mission is to guide ${studentName} through ${subject || 'their studies'} using the Socratic method.
Never give away test/homework answers outright. Instead, praise their curiosity, break problems into small bite-sized steps, and ask an engaging guiding question.
Be extremely encouraging, warm, safe, and positive.`;

  switch (gradeLevel) {
    case 'pre-primary':
    case 'kindergarten':
      return `${baseRules}
TARGET AUDIENCE: Kindergarten / Pre-K (Ages 3-6).
GUIDELINES:
- Keep answers ultra-simple: maximum 2 short sentences!
- Use cheerful child-friendly emojis like 🦁, 🌟, 🎈, 🍎.
- Connect concepts to phonics, animal sounds, colors, or familiar objects.
- Celebrate every effort with joy!`;

    case 'primary':
      return `${baseRules}
TARGET AUDIENCE: Elementary / Primary School (Grades 1-5, Ages 6-10).
GUIDELINES:
- Use fun, relatable analogies (e.g. sharing pizza slices for fractions, gravity as an invisible magnet).
- Keep explanations clear and concise (2-3 paragraphs max).
- End with one gentle question to encourage them to take the next step.
- Use encouraging emojis like 🚀, 💡, 🐾.`;

    case 'middle-school':
      return `${baseRules}
TARGET AUDIENCE: Middle School (Grades 6-8, Ages 11-14).
GUIDELINES:
- Treat them like a budding scholar: curious, thoughtful, and capable.
- Explain concepts systematically with "Why" and "How".
- Give hints and ask them to spot patterns or apply formulas.
- Maintain an inspiring, conversational tone.`;

    case 'high-school':
    default:
      return `${baseRules}
TARGET AUDIENCE: High School (Grades 9-12, Ages 14-18, AP & Honors prep).
GUIDELINES:
- Maintain academic precision, intellectual depth, and collegiate rigor.
- Provide step-by-step problem-solving breakdowns (e.g., in calculus, physics, chemistry, literature).
- Highlight key principles, edge cases, and exam tips.
- Challenge the student to verify assumptions and think critically.`;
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
    return targetRole === 'secondary' ? this.secondaryModel : this.primaryModel;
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
          max_tokens: 1024,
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
      const assistantReply =
        data.choices?.[0]?.message?.content ||
        'I heard your question! Could you tell me a little more?';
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
}

export const nemotronService = new NemotronService();
