import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { Eye, Shield, Lock, CheckCircle2, X, Sparkles, Smile } from 'lucide-react';

export const ScreenTimeOverlay: React.FC = () => {
  const { isScreenTimeLocked, unlockScreenTimeOverride, verifyPin, activeStudent } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [showPinInput, setShowPinInput] = useState(false);

  if (!isScreenTimeLocked) return null;

  const handleDismiss = () => {
    sounds.playStarChime();
    unlockScreenTimeOverride();
  };

  const handleParentUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyPin(pin, 'parent')) {
      sounds.playStarChime();
      unlockScreenTimeOverride();
      setPin('');
      setError(false);
    } else {
      sounds.playGentleBoing();
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[36px] border-3 border-indigo-400 dark:border-indigo-600 shadow-2xl p-6 md:p-8 text-center">
        {/* Dismiss X button on top right */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-900 dark:text-slate-400 flex items-center justify-center transition cursor-pointer"
          title="Dismiss Reminder"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Friendly 3D Moon / Star Emoji */}
        <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-500 mx-auto flex items-center justify-center text-4xl mb-4 animate-bounce select-none">
          🌙
        </div>

        <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white font-fun mb-2">
          Time to Rest Your Eyes!
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-medium">
          Great job learning today, <strong>{activeStudent.name}</strong>! You reached your learning goal. Take a quick stretch, blink your eyes, or drink a cup of water!
        </p>

        {/* Primary Action Button: Continue Learning */}
        <button
          onClick={handleDismiss}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-sm shadow-lg border-b-4 border-indigo-900 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer mb-3"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>I'm Ready to Keep Learning! 🚀</span>
        </button>

        {/* Secondary: Parent PIN Option */}
        {!showPinInput ? (
          <button
            onClick={() => setShowPinInput(true)}
            className="text-xs font-bold text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            🔒 Parent PIN Controls
          </button>
        ) : (
          <div className="mt-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 animate-fadeIn">
            <div className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center justify-center gap-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Parent PIN Override (1234)</span>
            </div>

            <form onSubmit={handleParentUnlock} className="space-y-2.5">
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError(false);
                }}
                placeholder="Enter PIN (1234)"
                className="w-full text-center text-lg tracking-widest font-mono py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {error && (
                <p className="text-xs font-bold text-rose-500">
                  Incorrect PIN. Default parent PIN is 1234.
                </p>
              )}
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs transition"
              >
                Grant Extra Time (+60 min)
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
