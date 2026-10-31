import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds, speakText } from '../../utils/audio';
import { Sparkles, ArrowLeft, User, AlertCircle, ShieldCheck, Eye, EyeOff, Lock, Delete } from 'lucide-react';

interface StudentLoginPageProps {
  onBack: () => void;
  onSuccess: () => void;
}

export const StudentLoginPage: React.FC<StudentLoginPageProps> = ({ onBack, onSuccess }) => {
  const { login } = useApp();
  const [studentIdentifier, setStudentIdentifier] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPinFocused, setIsPinFocused] = useState(false);

  const pinInputRef = useRef<HTMLInputElement>(null);
  const identifierInputRef = useRef<HTMLInputElement>(null);

  // Focus identifier input on mount
  useEffect(() => {
    identifierInputRef.current?.focus();
  }, []);

  const handleKeypadPress = (digit: string) => {
    sounds.playPop();
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      setError(null);
    }
    pinInputRef.current?.focus();
  };

  const handleKeypadBackspace = () => {
    sounds.playPop();
    setPin((prev) => prev.slice(0, -1));
    setError(null);
    pinInputRef.current?.focus();
  };

  const handleKeypadClear = () => {
    sounds.playPop();
    setPin('');
    setError(null);
    pinInputRef.current?.focus();
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isLoading) return;

    const cleanIdentifier = studentIdentifier.trim().toLowerCase();
    if (!cleanIdentifier) {
      setError('Please enter your learner code or student username.');
      sounds.playGentleBoing();
      identifierInputRef.current?.focus();
      return;
    }
    if (pin.length < 4) {
      setError('Please enter your complete 4-digit student PIN.');
      sounds.playGentleBoing();
      pinInputRef.current?.focus();
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const ok = await login({
        studentId: cleanIdentifier,
        username: cleanIdentifier,
        pin,
      });

      if (ok) {
        sounds.playCelebration();
        speakText('Welcome back to LuminaLearn Academy!');
        onSuccess();
      } else {
        sounds.playGentleBoing();
        setError('Incorrect learner code or security PIN. Please check with your teacher or parent.');
        setPin('');
        pinInputRef.current?.focus();
      }
    } catch {
      setError('Connection error. Please verify your network and try again.');
    } finally {
      setIsLoading(false);
    }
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

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center text-3xl shadow-md mb-3">
            🎒
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white font-fun">
            Student Sign In
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Enter your learner code and 4-digit PIN to begin learning
          </p>
        </div>

        {/* Student Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Learner Identifier Input */}
          <div>
            <label
              htmlFor="student-code-input"
              className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
            >
              Learner Code or Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                id="student-code-input"
                ref={identifierInputRef}
                type="text"
                value={studentIdentifier}
                onChange={(e) => {
                  setStudentIdentifier(e.target.value);
                  setError(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (pin.length < 4) {
                      pinInputRef.current?.focus();
                    } else {
                      handleSubmit();
                    }
                  }
                }}
                placeholder="e.g. leo, maya, samir, or student code"
                autoComplete="username"
                required
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>
          </div>

          {/* 4-Digit Accessible Synchronized PIN Entry */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="student-pin-hidden-input"
                className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
              >
                Secret 4-Digit PIN
              </label>
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="text-[11px] font-bold text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1 transition cursor-pointer"
                title={showPin ? 'Hide PIN digits' : 'Show PIN digits'}
              >
                {showPin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showPin ? 'Hide' : 'Show'}</span>
              </button>
            </div>

            {/* Real Controlled Input (Keeps full physical keyboard & numpad compatibility) */}
            <input
              id="student-pin-hidden-input"
              ref={pinInputRef}
              type={showPin ? 'text' : 'password'}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              value={pin}
              onFocus={() => setIsPinFocused(true)}
              onBlur={() => setIsPinFocused(false)}
              onChange={(e) => {
                const numericOnly = e.target.value.replace(/\D/g, '').slice(0, 4);
                setPin(numericOnly);
                setError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && pin.length === 4 && studentIdentifier.trim()) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              aria-label="Secret 4-digit student PIN"
              className="opacity-0 absolute -z-10 w-0 h-0 pointer-events-none"
              autoComplete="current-password"
            />

            {/* 4 Accessible Segmented Focusable Target Cells */}
            <div
              onClick={() => pinInputRef.current?.focus()}
              className="flex justify-center items-center gap-3 py-2 cursor-text"
              role="group"
              aria-label="4-digit PIN display"
            >
              {[0, 1, 2, 3].map((idx) => {
                const hasDigit = pin.length > idx;
                const isCurrentActive = isPinFocused && pin.length === idx;
                return (
                  <div
                    key={idx}
                    className={`w-12 h-14 rounded-2xl flex items-center justify-center font-black text-xl border-2 transition-all select-none ${
                      isCurrentActive
                        ? 'border-indigo-600 ring-2 ring-indigo-300 dark:ring-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/50 scale-105'
                        : hasDigit
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400'
                    }`}
                  >
                    {hasDigit ? (showPin ? pin[idx] : '●') : ''}
                  </div>
                );
              })}
            </div>
            <div className="text-[11px] text-slate-400 text-center mt-1">
              Type with physical keyboard/numpad or tap the buttons below
            </div>
          </div>

          {/* Tactile On-Screen Keypad for Touch Devices */}
          <div className="pt-2">
            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleKeypadPress(digit)}
                  className="py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-black text-base text-slate-800 dark:text-white transition active:scale-95 shadow-xs cursor-pointer select-none"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={handleKeypadClear}
                className="py-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/40 font-bold text-xs transition active:scale-95 cursor-pointer select-none"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => handleKeypadPress('0')}
                className="py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-black text-base text-slate-800 dark:text-white transition active:scale-95 shadow-xs cursor-pointer select-none"
              >
                0
              </button>
              <button
                type="button"
                onClick={handleKeypadBackspace}
                className="py-3 rounded-2xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-bold text-xs transition active:scale-95 cursor-pointer select-none"
                title="Backspace"
              >
                ⌫
              </button>
            </div>
          </div>

          {/* Error Notice */}
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isLoading || pin.length < 4 || !studentIdentifier.trim()}
            className={`w-full py-3.5 rounded-2xl font-black text-sm tracking-wide text-white transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
              isLoading || pin.length < 4 || !studentIdentifier.trim()
                ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed opacity-60'
                : 'bg-gradient-to-r from-indigo-600 via-indigo-700 to-teal-600 hover:from-indigo-500 hover:to-teal-500 hover:shadow-lg active:scale-98'
            }`}
          >
            {isLoading ? (
              <span>Verifying Learner PIN...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Enter Student Academy</span>
              </>
            )}
          </button>
        </form>

        {/* Demo Learner Quick Chips */}
        <div className="mt-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-2">
          <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 text-center">
            Demo Learner Accounts (PIN: 1234):
          </div>
          <div className="flex flex-wrap gap-1.5 justify-center">
            {[
              { id: 'leo', label: '🦁 Leo (KG EYFS)' },
              { id: 'maya', label: '🦊 Maya (G4 CBSE)' },
              { id: 'sam', label: '🐼 Samir (G7 CBSE)' },
              { id: 'rahul', label: '🐯 Rahul (G10 TS SSC)' },
              { id: 'rohan', label: '🦅 Rohan (G10 ICSE)' },
              { id: 'priya', label: '🐬 Priya (G10 CBSE)' },
              { id: 'elena', label: '🦉 Elena (G11 Science)' },
              { id: 'arjun', label: '🐺 Arjun (G12 Commerce)' },
              { id: 'ananya', label: '🦚 Ananya (G12 Humanities)' },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setStudentIdentifier(st.id);
                  setPin('1234');
                }}
                className="px-2 py-1 rounded-lg text-[10px] font-bold bg-white dark:bg-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 transition cursor-pointer"
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Security & Safe Notice */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
          <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>COPPA-Compliant Student Sign-In (Zero Ads · Encrypted)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

