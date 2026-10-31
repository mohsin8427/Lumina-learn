/**
 * LuminaLearn Speech Recognition Service (Speech-to-Text)
 *
 * Provides optional, child-safe voice input using the browser Web Speech API.
 * Features:
 * - Explicit user button trigger only (strictly zero background recording).
 * - Live interim transcript preview before sending with edit/cancel controls.
 * - Graceful permission-denied, network-error, and unsupported browser handling.
 * - Complete keyboard text chat fallback at every stage.
 * - Accurate Privacy Notice:
 *   Browser engines (Google Chrome, Microsoft Edge, Safari) transmit microphone audio
 *   to browser-vendor cloud speech recognition services (Google, Microsoft, Apple) to generate text.
 *   LuminaLearn application servers NEVER intercept, record, or store raw voice audio;
 *   only the finalized text question sent by the student is received by LuminaLearn.
 *   Offline speech recognition is not supported on standard desktop browsers.
 */

export type RecognitionState = 'idle' | 'listening' | 'processing' | 'error';

export interface SpeechRecognitionResultPayload {
  transcript: string;
  isFinal: boolean;
}

export interface SpeechRecognitionPrivacyNotice {
  engine: string;
  isLocalOnly: boolean;
  cloudProvider: 'Google' | 'Microsoft' | 'Apple' | 'Unknown' | 'None';
  notice: string;
}

export function getSpeechRecognitionPrivacyNotice(): SpeechRecognitionPrivacyNotice {
  if (typeof window === 'undefined') {
    return {
      engine: 'Server / Test Environment',
      isLocalOnly: false,
      cloudProvider: 'None',
      notice:
        'Voice input requires a supported browser with an active internet connection. LuminaLearn servers never receive, record, or store raw voice audio.',
    };
  }

  const userAgent = navigator.userAgent || '';
  const isEdge = /Edg\//.test(userAgent);
  const isChrome = /Chrome/.test(userAgent) && /Google Inc/.test(navigator.vendor || '');
  const isSafari = /Safari/.test(userAgent) && !/Chrome/.test(userAgent);

  if (isEdge) {
    return {
      engine: 'Microsoft Edge Speech',
      isLocalOnly: false,
      cloudProvider: 'Microsoft',
      notice:
        'Voice input uses Microsoft online speech recognition. Audio is streamed securely to Microsoft servers for transcription. LuminaLearn servers never receive or store your raw voice recordings. Voice input requires an internet connection.',
    };
  }

  if (isChrome) {
    return {
      engine: 'Google Chrome Speech',
      isLocalOnly: false,
      cloudProvider: 'Google',
      notice:
        'Voice input uses Google cloud speech recognition. Audio is processed by Google servers to transcribe your question. LuminaLearn servers never receive or store your raw voice recordings. Voice input requires an internet connection.',
    };
  }

  if (isSafari) {
    return {
      engine: 'Apple Safari Speech',
      isLocalOnly: false,
      cloudProvider: 'Apple',
      notice:
        'Voice input uses Apple speech recognition (on-device or Apple cloud servers depending on device settings). LuminaLearn servers never receive or store your raw voice audio.',
    };
  }

  return {
    engine: 'Browser Web Speech API',
    isLocalOnly: false,
    cloudProvider: 'Unknown',
    notice:
      'Voice input is transcribed by your browser’s speech service. LuminaLearn servers never receive, record, or store your voice audio. Voice input is optional; text chat is always available.',
  };
}

export type RecognitionErrorType =
  | 'not-supported'
  | 'permission-denied'
  | 'no-speech'
  | 'network-error'
  | 'aborted'
  | 'unknown';

export class SpeechRecognitionService {
  private recognition: any = null;
  private state: RecognitionState = 'idle';
  private currentTranscript: string = '';

  private stateListeners: Set<(state: RecognitionState) => void> = new Set();
  private transcriptListeners: Set<(payload: SpeechRecognitionResultPayload) => void> = new Set();
  private errorListeners: Set<(error: { type: RecognitionErrorType; message: string }) => void> = new Set();

  constructor() {
    this.initRecognition();
  }

  private initRecognition() {
    if (typeof window === 'undefined') return;

    const SpeechRecognitionClass =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognitionClass) {
      try {
        this.recognition = new SpeechRecognitionClass();
        this.recognition.continuous = false; // Stop automatically when child finishes sentence
        this.recognition.interimResults = true; // Show live interim preview
        this.recognition.maxAlternatives = 1;
        this.recognition.lang = 'en-IN'; // Optimized for Indian English & natural Hinglish accents

        this.recognition.onstart = () => {
          this.setState('listening');
        };

        this.recognition.onresult = (event: any) => {
          let interim = '';
          let final = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            const text = res[0].transcript;
            if (res.isFinal) {
              final += text;
            } else {
              interim += text;
            }
          }

          const combined = final || interim;
          this.currentTranscript = combined;
          this.transcriptListeners.forEach((fn) =>
            fn({ transcript: combined, isFinal: Boolean(final) })
          );
        };

        this.recognition.onerror = (event: any) => {
          let errorType: RecognitionErrorType = 'unknown';
          let message = 'An error occurred during voice recognition.';

          if (event.error === 'not-allowed') {
            errorType = 'permission-denied';
            message = 'Microphone permission was denied. Please allow microphone access in your browser to speak with Nemo.';
          } else if (event.error === 'no-speech') {
            errorType = 'no-speech';
            message = 'No speech was detected. You can tap the microphone again or type your question below.';
          } else if (event.error === 'network') {
            errorType = 'network-error';
            message = 'Network error while recognizing speech. Please check your connection.';
          } else if (event.error === 'aborted') {
            errorType = 'aborted';
            message = 'Voice input was cancelled.';
          }

          this.setState('error');
          this.errorListeners.forEach((fn) => fn({ type: errorType, message }));
        };

        this.recognition.onend = () => {
          if (this.state === 'listening') {
            this.setState('idle');
          }
        };
      } catch (err) {
        console.warn('SpeechRecognition initialization error:', err);
        this.recognition = null;
      }
    }
  }

  public isSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  }

  public subscribe(
    onState: (state: RecognitionState) => void,
    onTranscript: (payload: SpeechRecognitionResultPayload) => void,
    onError: (error: { type: RecognitionErrorType; message: string }) => void
  ): () => void {
    this.stateListeners.add(onState);
    this.transcriptListeners.add(onTranscript);
    this.errorListeners.add(onError);

    return () => {
      this.stateListeners.delete(onState);
      this.transcriptListeners.delete(onTranscript);
      this.errorListeners.delete(onError);
    };
  }

  private setState(state: RecognitionState) {
    this.state = state;
    this.stateListeners.forEach((fn) => fn(state));
  }

  public startListening(language: 'hinglish' | 'english' | 'hindi' = 'hinglish'): boolean {
    if (!this.isSupported() || !this.recognition) {
      this.errorListeners.forEach((fn) =>
        fn({
          type: 'not-supported',
          message: 'Speech recognition is not supported in this browser. Please use text input.',
        })
      );
      return false;
    }

    if (this.state === 'listening') {
      return true;
    }

    this.currentTranscript = '';
    // Set appropriate recognition language tag
    if (language === 'hindi') {
      this.recognition.lang = 'hi-IN';
    } else {
      this.recognition.lang = 'en-IN'; // Best for Indian English and Hinglish code-switching
    }

    try {
      this.recognition.start();
      return true;
    } catch (err) {
      console.warn('SpeechRecognition start failed:', err);
      return false;
    }
  }

  public stopListening() {
    if (this.recognition && this.state === 'listening') {
      try {
        this.recognition.stop();
      } catch {}
      this.setState('idle');
    }
  }

  public cancel() {
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch {}
      this.currentTranscript = '';
      this.setState('idle');
    }
  }

  // Convenience aliases for flexible API usage
  public start(language: 'hinglish' | 'english' | 'hindi' = 'hinglish'): boolean {
    return this.startListening(language);
  }

  public stop(): void {
    this.stopListening();
  }

  public abort(): void {
    this.cancel();
  }

  public setLanguage(langTag: string): void {
    if (this.recognition) {
      this.recognition.lang = langTag;
    }
  }

  public onTranscript(fn: (payload: SpeechRecognitionResultPayload) => void): () => void {
    this.transcriptListeners.add(fn);
    return () => this.transcriptListeners.delete(fn);
  }

  public onStateChange(fn: (state: RecognitionState) => void): () => void {
    this.stateListeners.add(fn);
    return () => this.stateListeners.delete(fn);
  }

  public onError(fn: (error: { type: RecognitionErrorType; message: string }) => void): () => void {
    this.errorListeners.add(fn);
    return () => this.errorListeners.delete(fn);
  }

  public getState(): RecognitionState {
    return this.state;
  }
}

export const speechRecognitionService = new SpeechRecognitionService();
