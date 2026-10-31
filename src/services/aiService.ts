import { GradeLevel } from '../types';

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  model?: string;
  isSimulated?: boolean;
  latencyMs?: number;
}

export interface AiHealthStatus {
  success: boolean;
  configured: boolean;
  provider: 'openrouter';
  primaryModel: string;
  secondaryModel: string;
  activeDefaultModel: string;
  endpoint: string;
  status: 'ready' | 'simulated_fallback';
  error?: string;
}

export interface SendMessageParams {
  message: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
  gradeLevel: GradeLevel;
  subject?: string;
  studentName?: string;
  studentId?: string;
  targetModel?: 'primary' | 'secondary';
  languagePreference?: 'hinglish' | 'english' | 'hindi';
  boardCode?: string;
  academicStream?: string;
  chapterTitle?: string;
  lessonTitle?: string;
  learningObjectives?: string[];
  masteryScore?: number;
  teachingMode?: 'explain' | 'hint' | 'deep_dive' | 'practice';
}

export interface SendMessageResponse {
  success: boolean;
  reply: string;
  model: string;
  targetModelRole: 'primary' | 'secondary';
  isSimulated: boolean;
  latencyMs: number;
  tokensUsed?: number;
  provider: 'openrouter' | 'simulation';
  error?: string;
  message?: string;
}

const LOCAL_KEY_STORAGE = 'lumina_openrouter_api_key';
const LEGACY_KEY_STORAGE = 'lumina_nvidia_api_key';

// Automatically purge legacy client-side stored keys to protect student privacy and shared school computers
if (typeof window !== 'undefined' && window.localStorage) {
  try {
    localStorage.removeItem(LOCAL_KEY_STORAGE);
    localStorage.removeItem(LEGACY_KEY_STORAGE);
  } catch {}
}

export const aiService = {
  /**
   * Client-side API key storage is disabled for child safety and student privacy.
   * All OpenRouter/NVIDIA Nemotron credentials are managed securely server-side via process.env.
   */
  getStoredApiKey(): string {
    return '';
  },

  /**
   * Deprecated: Client-side key saving is disabled. Cleans up any residual storage.
   */
  saveStoredApiKey(_key: string): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        localStorage.removeItem(LOCAL_KEY_STORAGE);
        localStorage.removeItem(LEGACY_KEY_STORAGE);
      } catch {}
    }
  },

  /**
   * Check connection and health of OpenRouter Nemotron service
   */
  async checkHealth(): Promise<AiHealthStatus> {
    try {
      const customKey = this.getStoredApiKey();
      const headers: Record<string, string> = {};
      if (customKey) {
        headers['x-openrouter-api-key'] = customKey;
        headers['x-nvidia-api-key'] = customKey;
      }

      const res = await fetch('/api/ai/health', { headers });
      if (!res.ok) {
        throw new Error(`Health check returned status ${res.status}`);
      }
      return await res.json();
    } catch (err: any) {
      return {
        success: false,
        configured: false,
        provider: 'openrouter',
        primaryModel: 'nvidia/nemotron-3.5-lightning:free',
        secondaryModel: 'nvidia/nemotron-3-ultra:free',
        activeDefaultModel: 'nvidia/nemotron-3.5-lightning:free',
        endpoint: 'https://openrouter.ai/api/v1',
        status: 'simulated_fallback',
        error: err.message,
      };
    }
  },

  /**
   * Fetch quick-starter question suggestions tailored to the student's grade tier and subject
   */
  async getSuggestions(gradeLevel: GradeLevel, subject?: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams({ gradeLevel });
      if (subject && subject !== 'General') {
        queryParams.append('subject', subject);
      }
      const res = await fetch(`/api/ai/suggestions?${queryParams.toString()}`);
      if (!res.ok) {
        throw new Error('Failed to load suggestions');
      }
      const data = await res.json();
      return data.suggestions || [];
    } catch (err) {
      return [
        'How does this work?',
        'Can you give me a hint?',
        'Explain this in a fun way!',
      ];
    }
  },

  /**
   * Run the comparative evaluation benchmark between Lightning and Ultra
   */
  async fetchEvaluationReport(): Promise<any> {
    const customKey = this.getStoredApiKey();
    const headers: Record<string, string> = {};
    if (customKey) {
      headers['x-openrouter-api-key'] = customKey;
    }

    const res = await fetch('/api/ai/evaluate', { headers });
    if (!res.ok) {
      throw new Error('Failed to run model evaluation suite');
    }
    return await res.json();
  },

  /**
   * Send a question to the Nemotron tutor through the Express backend.
   * Default targetModel is 'primary' (Nemotron 3.5 Lightning).
   */
  async sendTutorMessage(params: SendMessageParams): Promise<SendMessageResponse> {
    const customKey = this.getStoredApiKey();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (customKey) {
      headers['x-openrouter-api-key'] = customKey;
      headers['x-nvidia-api-key'] = customKey;
    }

    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        ...params,
        targetModel: params.targetModel || 'primary',
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Failed to communicate with AI Tutor');
    }

    return data;
  },
};
