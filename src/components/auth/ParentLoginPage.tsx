import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { Shield, ArrowLeft, Lock, Mail, User, AlertCircle, ShieldCheck, KeyRound } from 'lucide-react';

interface ParentLoginPageProps {
  onBack: () => void;
  onSuccess: () => void;
}

export const ParentLoginPage: React.FC<ParentLoginPageProps> = ({ onBack, onSuccess }) => {
  const { login } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please provide your parent username/email and password.');
      sounds.playGentleBoing();
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const ok = await login({
        username: username.trim(),
        password,
      });

      if (ok) {
        sounds.playCelebration();
        onSuccess();
      } else {
        sounds.playGentleBoing();
        setError('Invalid credentials or rate limit exceeded. Please check your credentials.');
      }
    } catch {
      setError('Connection failed. Please verify your network.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemo = () => {
    sounds.playPop();
    setUsername('parent');
    setPassword('Parent123!');
    setError(null);
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center py-10 px-4 sm:px-6">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 animate-fadeIn">
        {/* Back to Selection */}
        <button
          onClick={() => {
            sounds.playPop();
            onBack();
          }}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 mb-6 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portals</span>
        </button>

        {/* Title */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-600 to-indigo-600 flex items-center justify-center text-white text-3xl shadow-md mb-3">
            🛡️
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white font-fun">
            Parent Portal Login
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Access screen time limits, verified ward progress, and COPPA permissions
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Parent Username or Email
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="parent or guardian@example.com"
                required
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || !username || !password}
            className={`w-full py-3.5 rounded-2xl font-black text-sm tracking-wide text-white transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
              isLoading || !username || !password
                ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed opacity-60'
                : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-teal-500 hover:shadow-lg active:scale-98'
            }`}
          >
            {isLoading ? (
              <span>Authenticating Parent Session...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Open Secure Parent Portal</span>
              </>
            )}
          </button>
        </form>

        {/* Demo Fill Helper */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-semibold">Development Testing:</span>
          <button
            type="button"
            onClick={handleFillDemo}
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Fill Demo Parent</span>
          </button>
        </div>

        {/* Security badge */}
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-1 text-[11px] text-slate-400">
            <Lock className="w-3 h-3 text-slate-400" />
            <span>HTTP-Only Encrypted Sessions · No Plaintext Storage</span>
          </div>
        </div>
      </div>
    </div>
  );
};
