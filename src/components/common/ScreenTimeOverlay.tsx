import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { Eye, Shield, Lock, CheckCircle2 } from 'lucide-react';

export const ScreenTimeOverlay: React.FC = () => {
  const { isScreenTimeLocked, unlockScreenTimeOverride, verifyPin, activeStudent } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  if (!isScreenTimeLocked) return null;

  const handleUnlock = (e: React.FormEvent) => {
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
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border-2 border-indigo-500 shadow-2xl p-6 md:p-8 text-center">
        <div className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center text-4xl mb-4 animate-bounce">
          🌙
        </div>

        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-fun mb-2">
          Time to Rest Your Eyes!
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
          Great job learning today, <strong>{activeStudent.name}</strong>! You reached your daily screen time goal. Take a break, stretch, drink water, or look out the window.
        </p>

        {/* Parent Override Form */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-bold text-slate-500 uppercase mb-2 flex items-center justify-center gap-1">
            <Lock className="w-3.5 h-3.5" />
            <span>Parent PIN Override</span>
          </div>

          <form onSubmit={handleUnlock} className="space-y-3">
            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setError(false);
              }}
              placeholder="Enter Parent PIN (1234)"
              className="w-full text-center text-lg tracking-widest font-mono py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {error && (
              <p className="text-xs font-bold text-rose-500">
                Incorrect PIN. Default parent PIN is 1234.
              </p>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition"
            >
              Grant Extra Learning Time (+30 min)
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
