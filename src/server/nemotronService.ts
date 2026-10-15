import dotenv from 'dotenv';
dotenv.config();

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export type GradeTier = 'pre-primary' | 'kindergarten' | 'primary' | 'middle-school' | 'high-school';

export interface TutorChatOptions {
  message: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
  gradeLevel: GradeTier;
  subject?: string;
  studentName?: string;
  customApiKey?: string;
}

export interface NemotronResponse {
  reply: string;
  model: string;
  isSimulated: boolean;
  tokensUsed?: number;
}

// Default NVIDIA NIM API catalog endpoint
const DEFAULT_NVIDIA_BASE_URL = 'https://integrate.api.nvidia.com/v1';
const DEFAULT_NEMOTRON_MODEL = 'nvidia/llama-3.1-nemotron-70b-instruct';

/**
 * Returns grade-tailored pedagogical instructions for the NVIDIA Nemotron model.
 */
function getSystemPrompt(gradeLevel: GradeTier, studentName: string = 'Learner', subject?: string): string {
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
 * Fallback simulation generator when no NVIDIA API key is available yet.
 */
function generateSimulatedReply(message: string, gradeLevel: GradeTier, subject?: string): string {
  const cleanMsg = message.toLowerCase();

  if (cleanMsg.includes('hello') || cleanMsg.includes('hi') || cleanMsg.includes('hey')) {
    if (gradeLevel === 'kindergarten' || gradeLevel === 'pre-primary') {
      return "Hi there, little star! 🌟 I'm Nemo, your Lumina learning buddy! What fun animal or letter shall we explore today? 🦁";
    }
    return `Hello! 🚀 I'm Nemo, your AI study companion powered by NVIDIA Nemotron. I'm ready to tackle ${subject || 'any subject'} with you. What problem or concept are we exploring?`;
  }

  if (gradeLevel === 'kindergarten' || gradeLevel === 'pre-primary') {
    return `That is such a wonderful question! 🎈 When we think about that, remember that practicing makes our brains grow strong like a lion! 🦁 What animal or sound would you like to hear next?`;
  }

  if (gradeLevel === 'primary') {
    return `Great thinking! 💡 Here is a helpful way to picture it: Imagine building a tower of colorful blocks. If we take one step at a time, what do you think the first block would be for "${message}"?`;
  }

  if (gradeLevel === 'middle-school') {
    return `Excellent inquiry! 🔍 In ${subject || 'this topic'}, the key is to look at the underlying cause and effect. Let's break this down: What is the main relationship or formula you notice here?`;
  }

  return `That's an insightful question. In ${subject || 'this domain'}, we analyze this from first principles. Consider how the fundamental variables interact. What is your initial hypothesis for solving this?`;
}

export class NemotronService {
  private apiKey: string | undefined;
  private baseUrl: string;
  private model: string;

  constructor() {
    this.apiKey = process.env.NVIDIA_API_KEY;
    this.baseUrl = process.env.NVIDIA_BASE_URL || DEFAULT_NVIDIA_BASE_URL;
    this.model = process.env.NVIDIA_MODEL || DEFAULT_NEMOTRON_MODEL;
  }

  /**
   * Check if NVIDIA API credentials are configured and reachability status.
   */
  public async getHealthStatus(customKey?: string): Promise<{
    configured: boolean;
    model: string;
    endpoint: string;
    status: 'ready' | 'simulated_fallback';
  }> {
    const key = customKey || this.apiKey;
    const isConfigured = Boolean(key && key !== 'nvapi-your-key-here' && key.startsWith('nvapi-'));

    return {
      configured: isConfigured,
      model: this.model,
      endpoint: this.baseUrl,
      status: isConfigured ? 'ready' : 'simulated_fallback',
    };
  }

  /**
   * Send a chat completion request to NVIDIA Nemotron.
   */
  public async chat(options: TutorChatOptions): Promise<NemotronResponse> {
    const key = options.customApiKey || this.apiKey;
    const hasValidKey = Boolean(key && key !== 'nvapi-your-key-here' && key.startsWith('nvapi-'));

    // If key not configured, use educational simulation mode
    if (!hasValidKey) {
      return {
        reply: generateSimulatedReply(options.message, options.gradeLevel, options.subject),
        model: `${this.model} (Simulated Demo - Add NVIDIA_API_KEY to activate live API)`,
        isSimulated: true,
      };
    }

    const systemPrompt = getSystemPrompt(options.gradeLevel, options.studentName, options.subject);

    const messages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
    ];

    // Include recent history if provided (limit last 6 messages for context)
    if (options.history && options.history.length > 0) {
      const recent = options.history.slice(-6);
      for (const h of recent) {
        messages.push({
          role: h.role,
          content: h.content,
        });
      }
    }

    messages.push({ role: 'user', content: options.message });

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 35000); // 35-sec timeout

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature: 0.25,
          top_p: 0.8,
          max_tokens: 1024,
          stream: false,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`[NVIDIA Nemotron Error] Status ${response.status}:`, errorText);

        if (response.status === 401) {
          throw new Error('Invalid NVIDIA API key. Please verify your NGC API key from build.nvidia.com.');
        } else if (response.status === 429) {
          throw new Error('NVIDIA API rate limit reached. Please wait a moment before trying again.');
        } else {
          throw new Error(`NVIDIA API returned error ${response.status}: ${response.statusText}`);
        }
      }

      const data = await response.json();
      const assistantReply = data.choices?.[0]?.message?.content || 'I heard your question! Could you tell me a little more?';
      const tokens = data.usage?.total_tokens;

      return {
        reply: assistantReply,
        model: this.model,
        isSimulated: false,
        tokensUsed: tokens,
      };
    } catch (err: any) {
      clearTimeout(timeout);
      if (err.name === 'AbortError') {
        throw new Error('NVIDIA Nemotron request timed out. Please check your connection and try again.');
      }
      throw err;
    }
  }
}

export const nemotronService = new NemotronService();
