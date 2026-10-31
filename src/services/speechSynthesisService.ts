/**
 * LuminaLearn Expressive Speech Synthesis Service
 *
 * Provides age-adaptive voice presets, playback controls (Play, Pause, Resume, Stop, Replay),
 * speed adjustment, and a global coordinator preventing overlapping audio playback across components.
 */

import { getSpeechText, SpeechPreparationOptions } from './pronunciationDictionary';

export type VoicePresetType = 'little-learner' | 'curious-explorer' | 'focused-scholar' | 'exam-coach';

export type PlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'completed' | 'error';

export interface VoicePresetConfig {
  name: string;
  label: string;
  description: string;
  rate: number;
  pitch: number;
  volume: number;
  preferredVoices: string[];
}

export const VOICE_PRESETS: Record<VoicePresetType, VoicePresetConfig> = {
  'little-learner': {
    name: 'little-learner',
    label: 'Little Learner',
    description: 'Warm, friendly and expressive with cheerful pauses (Ages 3–7)',
    rate: 0.85,
    pitch: 1.25,
    volume: 1.0,
    preferredVoices: ['Google UK English Female', 'Natural', 'Samantha', 'Victoria', 'Zira'],
  },
  'curious-explorer': {
    name: 'curious-explorer',
    label: 'Curious Explorer',
    description: 'Conversational, lively and encouraging (Ages 8–10)',
    rate: 0.92,
    pitch: 1.15,
    volume: 1.0,
    preferredVoices: ['Google US English', 'Samantha', 'Karen', 'Natural'],
  },
  'focused-scholar': {
    name: 'focused-scholar',
    label: 'Focused Scholar',
    description: 'Calm, clear and moderately paced (Ages 11–13)',
    rate: 0.96,
    pitch: 1.0,
    volume: 1.0,
    preferredVoices: ['Google UK English Male', 'Daniel', 'Alex', 'David'],
  },
  'exam-coach': {
    name: 'exam-coach',
    label: 'Exam Coach',
    description: 'Precise pronunciation, measured pacing and step emphasis (Ages 14–18)',
    rate: 1.0,
    pitch: 1.0,
    volume: 1.0,
    preferredVoices: ['Google UK English Male', 'Rishi', 'Daniel', 'Natural'],
  },
};

export function resolveVoicePreset(gradeLevel: string): VoicePresetType {
  const norm = String(gradeLevel || '').toLowerCase().trim().replace(/[\s_]+/g, '-');
  if (['pre-k', 'pre-primary', 'kindergarten', 'grade-1', 'grade-2', 'class-1', 'class-2'].includes(norm)) {
    return 'little-learner';
  }
  if (['grade-3', 'grade-4', 'grade-5', 'class-3', 'class-4', 'class-5', 'primary'].includes(norm)) {
    return 'curious-explorer';
  }
  if (['grade-6', 'grade-7', 'grade-8', 'class-6', 'class-7', 'class-8', 'middle-school'].includes(norm)) {
    return 'focused-scholar';
  }
  return 'exam-coach';
}

export type TeachingProfileId = 'profile-a' | 'profile-b' | 'profile-c' | 'profile-d' | 'profile-e';

export function resolveTeachingProfile(gradeLevel: string): TeachingProfileId {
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
  return 'profile-e';
}

export interface PlaybackOptions extends SpeechPreparationOptions {
  preset?: VoicePresetType;
  speedMultiplier?: number; // 0.75, 1.0, 1.25
  instanceId?: string;
  onStatusChange?: (status: PlaybackStatus) => void;
  onProgress?: (progressPercent: number) => void;
}

export interface SpeechSynthesisProvider {
  readonly id: string;
  readonly name: string;
  isAvailable(): boolean;
  speak(
    speechText: string,
    options: PlaybackOptions,
    callbacks: {
      onStart: () => void;
      onEnd: () => void;
      onError: (err: any) => void;
    }
  ): boolean;
  stop(): void;
  pause?(): void;
  resume?(): void;
}

/**
 * Standard Browser Web Speech API Provider (default, zero-latency, zero-cost)
 */
export class BrowserWebSpeechProvider implements SpeechSynthesisProvider {
  readonly id = 'browser-web-speech';
  readonly name = 'Browser Web Speech API';
  private activeUtterance: SpeechSynthesisUtterance | null = null;

  public isAvailable(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public speak(
    speechText: string,
    options: PlaybackOptions,
    callbacks: {
      onStart: () => void;
      onEnd: () => void;
      onError: (err: any) => void;
    }
  ): boolean {
    if (!this.isAvailable()) return false;

    const presetKey = options.preset || 'curious-explorer';
    const config = VOICE_PRESETS[presetKey] || VOICE_PRESETS['curious-explorer'];
    const speed = options.speedMultiplier || 1.0;
    const effectiveRate = Math.min(2.0, Math.max(0.5, config.rate * speed));

    try {
      const utterance = new SpeechSynthesisUtterance(speechText);
      this.activeUtterance = utterance;

      utterance.rate = effectiveRate;
      // Cap pitch to natural conversational range (0.9 to 1.15) to prevent chipmunk / robotic tones
      utterance.pitch = Math.min(1.15, Math.max(0.9, config.pitch));
      utterance.volume = config.volume;

      // Select natural sounding voice if available
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        let matchedVoice: SpeechSynthesisVoice | undefined;

        const requestedLang = options.language || 'hinglish';
        const isDevanagari = /[\u0900-\u097F]/.test(speechText);
        const isHindi = requestedLang === 'hindi' || isDevanagari;
        const isHinglish = requestedLang === 'hinglish' || (!isHindi && requestedLang !== 'english');

        if (isHindi) {
          // 1. Look for native Hindi voices (Devanagari script support)
          matchedVoice = voices.find(
            (v) =>
              v.lang.toLowerCase().startsWith('hi') ||
              v.name.toLowerCase().includes('hindi') ||
              v.name.includes('हिन्दी') ||
              v.name.toLowerCase().includes('kalpana') ||
              v.name.toLowerCase().includes('hemant')
          );
        } else if (isHinglish) {
          // 2. Look for Indian English voices first (great for Hinglish cadence and vocabulary)
          matchedVoice = voices.find(
            (v) =>
              (v.lang.toLowerCase() === 'en-in' || v.lang.toLowerCase().startsWith('en_in')) ||
              v.name.toLowerCase().includes('india') ||
              v.name.toLowerCase().includes('indian') ||
              v.name.toLowerCase().includes('rishi') ||
              v.name.toLowerCase().includes('heera') ||
              v.name.toLowerCase().includes('ravi') ||
              v.name.toLowerCase().includes('veena') ||
              v.name.toLowerCase().includes('neerja') ||
              v.name.toLowerCase().includes('prabhat') ||
              v.name.toLowerCase().includes('madhur') ||
              v.name.toLowerCase().includes('swara') ||
              v.name.toLowerCase().includes('kavya') ||
              v.name.toLowerCase().includes('ananya')
          );
        }

        // 3. Fall back to preset preferred voices
        if (!matchedVoice) {
          for (const preferred of config.preferredVoices) {
            matchedVoice = voices.find((v) => v.name.includes(preferred));
            if (matchedVoice) break;
          }
        }

        // 4. Fall back to any English voice
        if (!matchedVoice) {
          matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
        }

        // 5. Final fallback to default voice
        if (!matchedVoice && voices.length > 0) {
          matchedVoice = voices.find((v) => v.default) || voices[0];
        }

        if (matchedVoice) {
          utterance.voice = matchedVoice;
        }
      }

      utterance.onstart = () => callbacks.onStart();
      utterance.onend = () => {
        callbacks.onEnd();
        this.activeUtterance = null;
      };
      utterance.onerror = (e) => {
        if (e.error === 'canceled' || e.error === 'interrupted') return;
        callbacks.onError(e);
        this.activeUtterance = null;
      };

      window.speechSynthesis.speak(utterance);
      return true;
    } catch (err) {
      callbacks.onError(err);
      return false;
    }
  }

  public stop(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.activeUtterance = null;
  }

  public pause(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
  }

  public resume(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
    }
  }
}

/**
 * Local Neural TTS Provider (Phase 5.5: Indian English Neural TTS - MeloTTS / AI4Bharat)
 * Gracefully connects to self-hosted server-side `/api/ai/tts` microservice endpoint.
 * Gracefully falls back to BrowserWebSpeechProvider when self-hosted endpoint is unavailable.
 */
export class LocalNeuralTtsProvider implements SpeechSynthesisProvider {
  readonly id = 'local-neural-tts';
  public name = 'Local Neural TTS (IndicTTS / MeloTTS)';
  private serverEndpoint: string | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  private activeBlobUrl: string | null = null;
  private activeEngineName: string = 'IndicTTS Indian English (IIT Madras)';
  private activeProviderKey: string = 'ai4bharat-indic-tts';

  constructor(endpoint?: string) {
    this.serverEndpoint = endpoint || null;
  }

  public isAvailable(): boolean {
    return Boolean(this.serverEndpoint);
  }

  public setEngineMetadata(providerKey: string, voice?: string, details?: string) {
    this.activeProviderKey = providerKey;
    if (providerKey === 'ai4bharat-indic-tts') {
      this.activeEngineName = 'IndicTTS Indian English (IIT Madras)';
      this.name = 'IndicTTS Neural (en-IN - IIT Madras)';
    } else if (providerKey === 'melotts-en-india') {
      this.activeEngineName = 'MeloTTS Indian English (EN-INDIA)';
      this.name = 'MeloTTS Neural (en-IN - MyShell)';
    } else {
      this.activeEngineName = details || voice || 'Local Neural TTS';
      this.name = 'Local Neural TTS';
    }
  }

  public getActiveEngineName(): string {
    return this.activeEngineName;
  }

  public getActiveProviderKey(): string {
    return this.activeProviderKey;
  }

  public speak(
    speechText: string,
    options: PlaybackOptions,
    callbacks: {
      onStart: () => void;
      onEnd: () => void;
      onError: (err: any) => void;
    }
  ): boolean {
    if (!this.isAvailable()) {
      callbacks.onError(new Error('Local neural TTS endpoint not configured'));
      return false;
    }

    if (typeof window === 'undefined') {
      callbacks.onError(new Error('Window audio context is unavailable'));
      return false;
    }

    this.stop();

    const speed = options.speedMultiplier || 1.0;
    const payload = {
      text: speechText,
      speed,
      language: options.language || 'hinglish',
      profile: options.profile || 'profile-e',
    };

    const endpointUrl = `${this.serverEndpoint}/synthesize`;

    fetch(endpointUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Neural TTS synthesis returned HTTP ${res.status}`);
        }
        const blob = await res.blob();
        if (blob.size === 0) {
          throw new Error('Received empty audio buffer from neural TTS engine');
        }

        const blobUrl = URL.createObjectURL(blob);
        this.activeBlobUrl = blobUrl;
        const audio = new Audio(blobUrl);
        this.activeAudio = audio;
        audio.playbackRate = speed;

        audio.onplay = () => callbacks.onStart();
        audio.onended = () => {
          this.cleanupBlob();
          callbacks.onEnd();
        };
        audio.onerror = (e) => {
          this.cleanupBlob();
          callbacks.onError(e);
        };

        return audio.play();
      })
      .catch((err) => {
        this.cleanupBlob();
        callbacks.onError(err);
      });

    return true;
  }

  private cleanupBlob(): void {
    if (this.activeBlobUrl && typeof window !== 'undefined') {
      URL.revokeObjectURL(this.activeBlobUrl);
      this.activeBlobUrl = null;
    }
  }

  public stop(): void {
    if (this.activeAudio) {
      this.activeAudio.pause();
      this.activeAudio.currentTime = 0;
      this.activeAudio = null;
    }
    this.cleanupBlob();
  }

  public pause(): void {
    if (this.activeAudio) {
      this.activeAudio.pause();
    }
  }

  public resume(): void {
    if (this.activeAudio) {
      this.activeAudio.play().catch(() => {});
    }
  }
}

export interface DiagnosticSpeechStatus {
  enginePreference: 'auto' | 'browser' | 'neural';
  activeProviderId: string;
  activeEngineName: string;
  isNeuralAvailable: boolean;
  isCurrentlySpeaking: boolean;
  status: PlaybackStatus;
}

class SpeechCoordinator {
  private activeProvider: SpeechSynthesisProvider;
  private fallbackProvider: BrowserWebSpeechProvider;
  private neuralProvider: LocalNeuralTtsProvider;
  private enginePreference: 'auto' | 'browser' | 'neural' = 'auto';
  private activeInstanceId: string | null = null;
  private currentStatus: PlaybackStatus = 'idle';
  private currentRawText: string = '';
  private currentOptions: PlaybackOptions = {};
  private progressTimer: any = null;
  private startTime: number = 0;
  private estimatedDurationMs: number = 0;

  // Diagnostic tracking
  private activeRunningProviderId: string = 'browser-web-speech';
  private activeRunningEngineName: string = 'Browser Web Speech API';
  private isNeuralVerifiedAvailable: boolean = false;

  // Listeners
  private statusListeners: Set<(instanceId: string, status: PlaybackStatus) => void> = new Set();
  private progressListeners: Set<(instanceId: string, percent: number) => void> = new Set();
  private diagnosticListeners: Set<(diag: DiagnosticSpeechStatus) => void> = new Set();

  constructor() {
    this.fallbackProvider = new BrowserWebSpeechProvider();
    this.neuralProvider = new LocalNeuralTtsProvider('/api/ai/tts');
    this.activeProvider = this.fallbackProvider;

    // Asynchronously probe neural backend on initial startup
    if (typeof window !== 'undefined') {
      this.probeNeuralStatus().catch(() => {});
    }
  }

  /**
   * Probes backend /api/ai/tts/status to verify neural microservice health.
   */
  public async probeNeuralStatus(): Promise<boolean> {
    try {
      const res = await fetch('/api/ai/tts/status');
      if (res.ok) {
        const data = await res.json();
        if (data.available && data.provider !== 'none') {
          this.isNeuralVerifiedAvailable = true;
          this.neuralProvider.setEngineMetadata(data.provider, data.voice, data.modelDetails);
          this.activeRunningEngineName = this.neuralProvider.getActiveEngineName();
          this.notifyDiagnosticChange();
          return true;
        }
      }
    } catch {
      // Offline
    }
    this.isNeuralVerifiedAvailable = false;
    this.activeRunningEngineName = 'Browser Web Speech API';
    this.notifyDiagnosticChange();
    return false;
  }

  public setProvider(provider: SpeechSynthesisProvider) {
    this.stopAll();
    this.activeProvider = provider;
    this.activeRunningProviderId = provider.id;
    this.activeRunningEngineName = provider.name;
    this.notifyDiagnosticChange();
  }

  public getActiveProvider(): SpeechSynthesisProvider {
    return this.activeProvider;
  }

  public getFallbackProvider(): BrowserWebSpeechProvider {
    return this.fallbackProvider;
  }

  public getNeuralProvider(): LocalNeuralTtsProvider {
    return this.neuralProvider;
  }

  public setEnginePreference(pref: 'auto' | 'browser' | 'neural') {
    this.enginePreference = pref;
    if (pref === 'browser') {
      this.activeProvider = this.fallbackProvider;
      this.activeRunningEngineName = 'Browser Web Speech API';
    } else if (pref === 'neural') {
      this.activeProvider = this.neuralProvider;
      this.activeRunningEngineName = this.neuralProvider.getActiveEngineName();
    }
    this.notifyDiagnosticChange();
  }

  public getEnginePreference(): 'auto' | 'browser' | 'neural' {
    return this.enginePreference;
  }

  public getDiagnosticStatus(): DiagnosticSpeechStatus {
    return {
      enginePreference: this.enginePreference,
      activeProviderId: this.activeRunningProviderId,
      activeEngineName: this.activeRunningEngineName,
      isNeuralAvailable: this.isNeuralVerifiedAvailable,
      isCurrentlySpeaking: this.currentStatus === 'playing',
      status: this.currentStatus,
    };
  }

  public subscribeDiagnostics(listener: (diag: DiagnosticSpeechStatus) => void): () => void {
    this.diagnosticListeners.add(listener);
    listener(this.getDiagnosticStatus());
    return () => {
      this.diagnosticListeners.delete(listener);
    };
  }

  private notifyDiagnosticChange() {
    const diag = this.getDiagnosticStatus();
    this.diagnosticListeners.forEach((fn) => fn(diag));
  }

  public subscribe(
    onStatus: (instanceId: string, status: PlaybackStatus) => void,
    onProgress?: (instanceId: string, percent: number) => void
  ): () => void {
    this.statusListeners.add(onStatus);
    if (onProgress) this.progressListeners.add(onProgress);
    return () => {
      this.statusListeners.delete(onStatus);
      if (onProgress) this.progressListeners.delete(onProgress);
    };
  }

  private setStatus(status: PlaybackStatus) {
    this.currentStatus = status;
    const id = this.activeInstanceId || 'global';
    this.statusListeners.forEach((fn) => fn(id, status));
    this.notifyDiagnosticChange();
  }

  private setProgress(percent: number) {
    const id = this.activeInstanceId || 'global';
    this.progressListeners.forEach((fn) => fn(id, percent));
  }

  /**
   * Stop any ongoing speech across the entire application.
   * Guarantees zero overlapping audio.
   */
  public stopAll() {
    if (this.progressTimer) {
      clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
    this.activeProvider.stop();
    this.fallbackProvider.stop();
    this.neuralProvider.stop();
    this.activeInstanceId = null;
    this.setStatus('idle');
    this.setProgress(0);
  }

  /**
   * Speak the provided text using age-adaptive pronunciation normalization.
   * In auto mode, prioritizes the self-hosted neural engine (IndicTTS/MeloTTS)
   * and seamlessly falls back to Browser Web Speech API if offline.
   */
  public speak(text: string, options: PlaybackOptions = {}): boolean {
    if (!text || text.trim().length === 0) {
      return false;
    }

    // Stop any existing narration first to guarantee zero overlapping audio
    this.stopAll();

    const instanceId = options.instanceId || `speech-${Date.now()}`;
    this.activeInstanceId = instanceId;
    this.currentRawText = text;
    this.currentOptions = options;

    // 1. Prepare phonetic speech text using pronunciation dictionary
    const speechText = getSpeechText(text, options);

    // 2. Select appropriate provider based on preference
    let providerToUse: SpeechSynthesisProvider;
    if (this.enginePreference === 'browser') {
      providerToUse = this.fallbackProvider;
    } else if (this.enginePreference === 'neural') {
      providerToUse = this.neuralProvider.isAvailable() ? this.neuralProvider : this.fallbackProvider;
    } else {
      // 'auto' mode: prefer neural if configured & available
      providerToUse = this.neuralProvider.isAvailable() ? this.neuralProvider : this.fallbackProvider;
    }

    if (!providerToUse.isAvailable()) {
      this.setStatus('error');
      return false;
    }

    // 3. Estimate duration for progress ticker
    const presetKey = options.preset || 'curious-explorer';
    const config = VOICE_PRESETS[presetKey] || VOICE_PRESETS['curious-explorer'];
    const speed = options.speedMultiplier || 1.0;
    const effectiveRate = Math.min(2.0, Math.max(0.5, config.rate * speed));
    const wordCount = speechText.split(/\s+/).length;
    this.estimatedDurationMs = Math.max(2000, ((wordCount / (150 * effectiveRate)) * 60) * 1000);
    this.startTime = Date.now();

    this.setStatus('loading');

    const trySpeak = (provider: SpeechSynthesisProvider, isFallbackAttempt: boolean): boolean => {
      return provider.speak(speechText, options, {
        onStart: () => {
          this.activeRunningProviderId = provider.id;
          this.activeRunningEngineName = provider.id === 'local-neural-tts'
            ? this.neuralProvider.getActiveEngineName()
            : 'Browser Web Speech API';
          this.setStatus('playing');
          this.startProgressTicker();
        },
        onEnd: () => {
          if (this.progressTimer) clearInterval(this.progressTimer);
          this.setProgress(100);
          this.setStatus('completed');
        },
        onError: (err) => {
          console.warn(`[SpeechSynthesis Error - ${provider.name}]:`, err);
          if (!isFallbackAttempt && provider.id !== this.fallbackProvider.id && this.fallbackProvider.isAvailable()) {
            console.log('[SpeechSynthesis]: Neural playback failed, falling back to Browser Web Speech API...');
            this.activeRunningProviderId = this.fallbackProvider.id;
            this.activeRunningEngineName = 'Browser Web Speech API';
            trySpeak(this.fallbackProvider, true);
            return;
          }
          if (this.progressTimer) clearInterval(this.progressTimer);
          this.setStatus('error');
        },
      });
    };

    const started = trySpeak(providerToUse, false);
    if (!started) {
      this.setStatus('error');
    }
    return started;
  }

  private startProgressTicker() {
    if (this.progressTimer) clearInterval(this.progressTimer);
    this.progressTimer = setInterval(() => {
      if (this.currentStatus !== 'playing') return;
      const elapsed = Date.now() - this.startTime;
      const percent = Math.min(95, Math.round((elapsed / this.estimatedDurationMs) * 100));
      this.setProgress(percent);
    }, 250);
  }

  public pause() {
    if (this.currentStatus === 'playing') {
      if (this.activeProvider.pause) this.activeProvider.pause();
      this.setStatus('paused');
    }
  }

  public resume() {
    if (this.currentStatus === 'paused') {
      if (this.activeProvider.resume) this.activeProvider.resume();
      this.setStatus('playing');
    }
  }

  public replay() {
    if (this.currentRawText) {
      this.speak(this.currentRawText, this.currentOptions);
    }
  }

  public getStatus(instanceId?: string): PlaybackStatus {
    if (instanceId && this.activeInstanceId !== instanceId) {
      return 'idle';
    }
    return this.currentStatus;
  }

  public isInstancePlaying(instanceId: string): boolean {
    return this.activeInstanceId === instanceId && (this.currentStatus === 'playing' || this.currentStatus === 'loading');
  }
}

export const speechCoordinator = new SpeechCoordinator();
