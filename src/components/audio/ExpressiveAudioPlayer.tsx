import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
  Gauge,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import {
  speechCoordinator,
  VoicePresetType,
  PlaybackStatus,
  VOICE_PRESETS,
} from '../../services/speechSynthesisService';

interface ExpressiveAudioPlayerProps {
  text: string;
  preset?: VoicePresetType;
  subject?: string;
  language?: 'hinglish' | 'english' | 'hindi';
  profile?: 'profile-a' | 'profile-b' | 'profile-c' | 'profile-d' | 'profile-e';
  className?: string;
  compact?: boolean;
  label?: string;
}

export const ExpressiveAudioPlayer: React.FC<ExpressiveAudioPlayerProps> = ({
  text,
  preset = 'curious-explorer',
  subject,
  language = 'hinglish',
  profile,
  className = '',
  compact = false,
  label = 'Listen with Expressive Voice',
}) => {
  const [instanceId] = useState(() => `player-${Math.random().toString(36).substring(2, 9)}`);
  const [status, setStatus] = useState<PlaybackStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState<number>(1.0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [diag, setDiag] = useState(() => speechCoordinator.getDiagnosticStatus());

  const presetConfig = VOICE_PRESETS[preset] || VOICE_PRESETS['curious-explorer'];

  // Subscribe to speech coordinator updates & diagnostics
  useEffect(() => {
    const unsubDiag = speechCoordinator.subscribeDiagnostics((d) => setDiag(d));
    const unsubscribe = speechCoordinator.subscribe(
      (activeId, newStatus) => {
        if (activeId === instanceId) {
          setStatus(newStatus);
          if (newStatus === 'completed' || newStatus === 'idle') {
            setProgress(0);
          }
        } else {
          // If another player started, reset this player to idle
          setStatus('idle');
          setProgress(0);
        }
      },
      (activeId, newPercent) => {
        if (activeId === instanceId) {
          setProgress(newPercent);
        }
      }
    );

    return () => {
      unsubscribe();
      // If this player was active when unmounting, stop narration
      if (speechCoordinator.isInstancePlaying(instanceId)) {
        speechCoordinator.stopAll();
      }
    };
  }, [instanceId]);

  const handlePlay = () => {
    setErrorMsg(null);
    const success = speechCoordinator.speak(text, {
      preset,
      subject,
      language,
      profile,
      speedMultiplier: speed,
      instanceId,
    });
    if (!success) {
      setErrorMsg('Speech is unavailable in this environment.');
    }
  };

  const handlePause = () => {
    speechCoordinator.pause();
  };

  const handleResume = () => {
    speechCoordinator.resume();
  };

  const handleStop = () => {
    speechCoordinator.stopAll();
  };

  const handleReplay = () => {
    handlePlay();
  };

  const cycleSpeed = () => {
    const speeds = [0.75, 1.0, 1.25];
    const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setSpeed(nextSpeed);
    // If playing, re-speak at the new speed
    if (status === 'playing') {
      speechCoordinator.speak(text, {
        preset,
        subject,
        language,
        profile,
        speedMultiplier: nextSpeed,
        instanceId,
      });
    }
  };

  const isPlaying = status === 'playing';
  const isPaused = status === 'paused';
  const isLoading = status === 'loading';

  if (compact) {
    return (
      <div className={`inline-flex items-center gap-1.5 ${className}`}>
        {isLoading ? (
          <span className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-500 animate-pulse text-xs">
            Preparing voice...
          </span>
        ) : isPlaying ? (
          <div className="flex items-center gap-1">
            <button
              onClick={handlePause}
              title="Pause Audio"
              className="p-1.5 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition cursor-pointer"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
            </button>
            <button
              onClick={handleStop}
              title="Stop Audio"
              className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 transition cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
            <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">
              {progress}%
            </span>
          </div>
        ) : isPaused ? (
          <button
            onClick={handleResume}
            title="Resume Audio"
            className="p-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition cursor-pointer flex items-center gap-1 text-xs font-bold"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Resume</span>
          </button>
        ) : (
          <button
            onClick={handlePlay}
            title={label}
            className="p-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:hover:bg-indigo-900 dark:text-indigo-300 transition cursor-pointer flex items-center gap-1 text-xs font-bold"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Listen</span>
          </button>
        )}

        {/* Engine status indicator badge */}
        <span
          title={`Active Voice Engine: ${diag.activeEngineName}`}
          className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5 select-none ${
            diag.activeProviderId === 'local-neural-tts'
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
          }`}
        >
          {diag.activeProviderId === 'local-neural-tts' ? '⚡ Neural' : '🌐 Browser'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`p-3.5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/50 space-y-2.5 transition-all ${className}`}
      role="region"
      aria-label="Expressive Audio Player"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs shadow-xs">
            <Volume2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5 leading-none">
              <span>{label}</span>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black uppercase bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200">
                {presetConfig.label}
              </span>
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
              {presetConfig.description}
            </div>
          </div>
        </div>

        {/* Speed Modifier Button */}
        <button
          onClick={cycleSpeed}
          title="Adjust speaking rate"
          className="px-2 py-1 rounded-lg text-[10px] font-black font-mono bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition cursor-pointer flex items-center gap-1"
        >
          <Gauge className="w-3 h-3 text-indigo-500" />
          <span>{speed}x</span>
        </button>
      </div>

      {/* Progress Bar (Visible when active) */}
      {(isPlaying || isPaused || isLoading) && (
        <div className="space-y-1">
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                isPaused ? 'bg-amber-500' : 'bg-gradient-to-r from-indigo-500 to-teal-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>{isLoading ? 'Preparing speech...' : isPaused ? 'Paused' : 'Playing...'}</span>
            <span>{progress}%</span>
          </div>
        </div>
      )}

      {/* Controls Bar */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          {!isPlaying && !isPaused && (
            <button
              onClick={handlePlay}
              disabled={isLoading}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition flex items-center gap-1.5 cursor-pointer active:scale-95 disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{status === 'completed' ? 'Replay' : 'Play Narration'}</span>
            </button>
          )}

          {isPlaying && (
            <button
              onClick={handlePause}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs transition flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>Pause</span>
            </button>
          )}

          {isPaused && (
            <button
              onClick={handleResume}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Resume</span>
            </button>
          )}

          {(isPlaying || isPaused) && (
            <button
              onClick={handleStop}
              className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold text-xs transition flex items-center gap-1 cursor-pointer"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>Stop</span>
            </button>
          )}

          {status === 'completed' && (
            <button
              onClick={handleReplay}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold">
          <span
            title={`Active Voice Engine: ${diag.activeEngineName}`}
            className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border select-none ${
              diag.activeProviderId === 'local-neural-tts'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
            }`}
          >
            {diag.activeProviderId === 'local-neural-tts' ? (
              <>
                <Sparkles className="w-3 h-3 text-emerald-500 fill-emerald-500" />
                <span>{diag.activeEngineName}</span>
              </>
            ) : (
              <span>🌐 Browser Web Speech</span>
            )}
          </span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-[11px] flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
};
