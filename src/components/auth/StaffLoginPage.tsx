import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { GraduationCap, ArrowLeft, Lock, User, AlertCircle, ShieldAlert } from 'lucide-react';

interface StaffLoginPageProps {
  onBack: () => void;
  onSuccess: (role: string) => void;
}

export const StaffLoginPage: React.FC<StaffLoginPageProps> = ({ onBack, onSuccess }) => {
  const { login } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please provide your staff username and password.');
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
        // Determine role based on username or session
        const normalized = username.trim().toLowerCase();
        const role = normalized.includes('admin') ? 'admin' : 'instructor';
        onSuccess(role);
      } else {
        sounds.playGentleBoing();
        setError('Invalid staff credentials or rate limit exceeded. Please check your credentials.');
      }
    } catch {
      setError('Connection failed. Please verify your network.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemoTeacher = () => {
    sounds.playPop();
    setUsername('teacher');
    setPassword('Teacher123!');
    setError(null);
  };

  const handleFillDemoAdmin = () => {
    sounds.playPop();
    setUsername('admin');
    setPassword('Admin123!');
    setError(null);
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center py-10 px-4 sm:px-6">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 animate-fadeIn">
        {/* Back Link */}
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
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-600 to-slate-800 flex items-center justify-center text-white text-3xl shadow-md mb-3">
            🎓
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white font-fun">
            Faculty & Staff Login
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Authorized access for classroom instructors and school administrators
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Staff Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="teacher or admin"
                required
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Staff Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold text-sm shadow-md transition disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? 'Verifying Credentials...' : 'Authenticate & Enter Portal'}
          </button>
        </form>

        {/* Demo Fast Fill Buttons */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-center">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
            Demo Credentials
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleFillDemoTeacher}
              className="py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
              <span>Teacher Demo</span>
            </button>
            <button
              type="button"
              onClick={handleFillDemoAdmin}
              className="py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-purple-500" />
              <span>Admin Demo</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
