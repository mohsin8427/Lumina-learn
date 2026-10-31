/**
 * LuminaLearn Local Neural TTS Service (Server-side)
 *
 * Pluggable backend adapter for self-hosted Indian English and Hinglish neural TTS engines.
 * Supported engines:
 * 1. MeloTTS (MyShell AI) - EN-INDIA accent model (MIT licensed, CPU-optimized, ~200MB)
 * 2. AI4Bharat Indic-TTS (IIT Madras) - en-IN & hi-IN models (MIT / CC-BY 4.0)
 *
 * Keeps all endpoint configurations and network communications on the server.
 * Provides fail-safe offline fallback reporting when the local microservice is not active.
 */

export interface NeuralTtsStatus {
  available: boolean;
  provider: 'melotts-en-india' | 'ai4bharat-indic-tts' | 'none';
  voice: string;
  accent: string;
  endpoint: string;
  license: string;
  modelDetails: string;
  reason?: string;
  fallback: 'browser-web-speech';
}

export interface SynthesizeRequest {
  text: string;
  speed?: number;
  language?: string;
  profile?: string;
  clause_pause_ms?: number;
  sentence_pause_ms?: number;
  idea_pause_ms?: number;
  question_pause_ms?: number;
}

export class TtsService {
  private primaryEndpoint: string;
  private fallbackEndpoint: string;
  private activeEndpoint: string | null = null;
  private cachedStatus: NeuralTtsStatus | null = null;
  private lastStatusCheck: number = 0;
  private readonly CACHE_TTL_MS = 4000; // Cache status for 4s

  constructor(primary?: string, fallback?: string) {
    this.primaryEndpoint = primary || process.env.INDIC_TTS_URL || 'http://localhost:5003';
    this.fallbackEndpoint = fallback || process.env.LOCAL_NEURAL_TTS_URL || 'http://localhost:5002';
  }

  /**
   * Checks available neural TTS microservices, prioritizing IndicTTS over MeloTTS.
   */
  public async getStatus(): Promise<NeuralTtsStatus> {
    const now = Date.now();
    if (this.cachedStatus && now - this.lastStatusCheck < this.CACHE_TTL_MS) {
      return this.cachedStatus;
    }

    // 1. Try Primary: IndicTTS (Pocket-TTS Distilled IIT Madras model on port 5003)
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1200);
      const res = await fetch(`${this.primaryEndpoint}/health`, { signal: controller.signal }).catch(() => null);
      clearTimeout(timeoutId);

      if (res && res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.available && data.modelLoaded !== false) {
          const status: NeuralTtsStatus = {
            available: true,
            provider: 'ai4bharat-indic-tts',
            voice: data.voice || 'en-IN-male-indictts',
            accent: 'Indian English (en-IN - IndicTTS)',
            endpoint: this.primaryEndpoint,
            license: 'MIT (IIT Madras / Kyutai Pocket-TTS)',
            modelDetails: data.modelDetails || 'IndicTTS Indian English Male (Pocket-TTS Distilled 6L)',
            fallback: 'browser-web-speech',
          };
          this.activeEndpoint = this.primaryEndpoint;
          this.cachedStatus = status;
          this.lastStatusCheck = now;
          return status;
        }
      }
    } catch {
      // Primary offline, try fallback
    }

    // 2. Try Secondary: MeloTTS (EN-INDIA checkpoint on port 5002)
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1200);
      const res = await fetch(`${this.fallbackEndpoint}/health`, { signal: controller.signal }).catch(() => null);
      clearTimeout(timeoutId);

      if (res && res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.available && data.modelLoaded !== false) {
          const status: NeuralTtsStatus = {
            available: true,
            provider: 'melotts-en-india',
            voice: data.voice || 'en-IN-indian-teacher',
            accent: 'Indian English (en-IN)',
            endpoint: this.fallbackEndpoint,
            license: 'MIT (Permissive Commercial & Educational Use)',
            modelDetails: data.modelDetails || 'MeloTTS-English (EN-INDIA checkpoint)',
            fallback: 'browser-web-speech',
          };
          this.activeEndpoint = this.fallbackEndpoint;
          this.cachedStatus = status;
          this.lastStatusCheck = now;
          return status;
        }
      }
    } catch {
      // Secondary offline
    }

    this.activeEndpoint = null;
    const offlineStatus: NeuralTtsStatus = {
      available: false,
      provider: 'none',
      voice: 'en-IN-browser-fallback',
      accent: 'Indian English (Web Speech API)',
      endpoint: this.primaryEndpoint,
      license: 'Browser Web Speech API (W3C Standard)',
      modelDetails: 'Neural microservices offline on ports 5003 (IndicTTS) and 5002 (MeloTTS). Browser Web Speech fallback active.',
      reason: 'No local neural TTS microservice detected. Browser Web Speech fallback active.',
      fallback: 'browser-web-speech',
    };

    this.cachedStatus = offlineStatus;
    this.lastStatusCheck = now;
    return offlineStatus;
  }

  /**
   * Synthesizes audio using the active self-hosted neural engine.
   * Transparently falls back to secondary neural engine if primary fails.
   */
  public async synthesize(req: SynthesizeRequest): Promise<{ buffer: Buffer; contentType: string } | null> {
    const status = await this.getStatus();
    if (!status.available || !this.activeEndpoint) {
      return null;
    }

    const payload = {
      text: req.text,
      speed: Math.max(0.5, Math.min(2.0, req.speed || 1.0)),
      accent: status.provider === 'ai4bharat-indic-tts' ? 'EN_INDIA' : 'EN-INDIA',
      language: req.language || 'hinglish',
      profile: req.profile || 'profile-e',
      clause_pause_ms: req.clause_pause_ms ?? 160,
      sentence_pause_ms: req.sentence_pause_ms ?? 380,
      idea_pause_ms: req.idea_pause_ms ?? 520,
      question_pause_ms: req.question_pause_ms ?? 440,
    };

    // Try current active endpoint
    const tryEndpoint = async (url: string) => {
      try {
        const res = await fetch(`${url}/synthesize`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) return null;
        const arrayBuffer = await res.arrayBuffer();
        const contentType = res.headers.get('content-type') || 'audio/wav';
        return { buffer: Buffer.from(arrayBuffer), contentType };
      } catch {
        return null;
      }
    };

    let result = await tryEndpoint(this.activeEndpoint);

    // If primary failed, failover immediately to fallback endpoint if different
    if (!result && this.activeEndpoint === this.primaryEndpoint) {
      console.warn('[Neural TTS Failover]: IndicTTS failed, attempting MeloTTS fallback on port 5002...');
      result = await tryEndpoint(this.fallbackEndpoint);
      if (result) {
        this.activeEndpoint = this.fallbackEndpoint;
      }
    }

    return result;
  }
}

export const ttsService = new TtsService();
