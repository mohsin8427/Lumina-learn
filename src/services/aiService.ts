import { GradeLevel } from '../types';

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  model?: string;
  isSimulated?: boolean;
}

export interface AiHealthStatus {
  success: boolean;
  configured: boolean;
  model: string;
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
}

export interface SendMessageResponse {
  success: boolean;
  reply: string;
  model: string;
  isSimulated: boolean;
  tokensUsed?: number;
  error?: string;
  message?: string;
}

const LOCAL_KEY_STORAGE = 'lumina_nvidia_api_key';

export const aiService = {
  /**
   * Get user-specified custom NVIDIA key from browser localStorage if available
   */
  getStoredApiKey(): string {
    return localStorage.getItem(LOCAL_KEY_STORAGE) || '';
  },

  /**
   * Save user-specified NVIDIA key into browser localStorage
   */
  saveStoredApiKey(key: string): void {
    if (!key) {
      localStorage.removeItem(LOCAL_KEY_STORAGE);
    } else {
      localStorage.setItem(LOCAL_KEY_STORAGE, key.trim());
    }
  },

  /**
   * Check connection and health of NVIDIA Nemotron service
   */
  async checkHealth(): Promise<AiHealthStatus> {
    try {
      const customKey = this.getStoredApiKey();
      const headers: Record<string, string> = {};
      if (customKey) {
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
        model: 'nvidia/llama-3.1-nemotron-70b-instruct',
        endpoint: 'https://integrate.api.nvidia.com/v1',
        status: 'simulated_fallback',
        error: err.message,
      };
    }
  },

  /**
   * Fetch quick-starter question suggestions tailored to the student's grade tier
   */
  async getSuggestions(gradeLevel: GradeLevel): Promise<string[]> {
    try {
      const res = await fetch(`/api/ai/suggestions?gradeLevel=${gradeLevel}`);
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
   * Send a question to the NVIDIA Nemotron tutor through the Express backend
   */
  async sendTutorMessage(params: SendMessageParams): Promise<SendMessageResponse> {
    const customKey = this.getStoredApiKey();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (customKey) {
      headers['x-nvidia-api-key'] = customKey;
    }

    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers,
      body: JSON.stringify(params),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Failed to communicate with AI Tutor');
    }

    return data;
  },
};
