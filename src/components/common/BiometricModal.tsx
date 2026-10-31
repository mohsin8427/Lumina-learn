import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { Fingerprint, Lock, ShieldAlert, X, ShieldCheck, Key } from 'lucide-react';

interface BiometricModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetRole: 'parent' | 'student' | 'instructor' | 'admin';
  onSuccess: () => void;
}

export const BiometricModal: React.FC<BiometricModalProps> = ({
  isOpen,
  onClose,
  targetRole,
  onSuccess,
}) => {
  const { verifyBiometric, verifyPin, activeStudent, login } = useApp();
  const [pinInput, setPinInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  // Interactive prototype simulation with honest UI labeling
  const handleSimulatedBiometricTouch = async () => {
    sounds.playPop();
    setIsScanning(true);
    setErrorMsg(null);

    setTimeout(async () => {
      const ok = await verifyBiometric();
      setIsScanning(false);
      if (ok) {
        sounds.playStarChime();
        onSuccess();
      } else {
        sounds.playGentleBoing();
        setErrorMsg('Simulated biometric timeout. Please authenticate with PIN or credentials.');
      }
    }, 800);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      // 1. Try real server-side authentication if password provided
      if (passwordInput && (targetRole === 'parent' || targetRole === 'instructor' || targetRole === 'admin')) {
        const ok = await login({
          username: targetRole === 'instructor' ? 'teacher' : targetRole,
          password: passwordInput,
        });

        if (ok) {
          sounds.playStarChime();
          setIsSubmitting(false);
          onSuccess();
          return;
        }
      }

      // 2. Validate PIN via verifyPin
      if (targetRole === 'parent' || targetRole === 'admin') {
        if (verifyPin(pinInput, 'parent')) {
          sounds.playStarChime();
          setIsSubmitting(false);
          onSuccess();
        } else {
          sounds.playGentleBoing();
          setIsSubmitting(false);
          setErrorMsg('Incorrect Parent PIN. (Default is 1234, or use password Parent123!)');
        }
      } else if (targetRole === 'instructor') {
        if (pinInput === '1234' || passwordInput === 'Teacher123!') {
          sounds.playStarChime();
          setIsSubmitting(false);
          onSuccess();
        } else {
          sounds.playGentleBoing();
          setIsSubmitting(false);
          setErrorMsg('Incorrect Teacher credentials. (Use PIN 1234 or password Teacher123!)');
        }
      } else {
        if (verifyPin(pinInput, 'student')) {
          sounds.playStarChime();
          setIsSubmitting(false);
          onSuccess();
        } else {
          sounds.playGentleBoing();
          setIsSubmitting(false);
          setErrorMsg(`Incorrect Student PIN for ${activeStudent.name}.`);
        }
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMsg(err.message || 'Authentication error.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Prototype Labeling */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-[11px] font-bold text-amber-700 dark:text-amber-300 mb-3">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Interactive Prototype Authentication</span>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center mb-3">
          <Fingerprint className="w-7 h-7" />
        </div>

        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-fun mb-1">
          {targetRole === 'parent' ? 'Parent Verification' : targetRole === 'instructor' ? 'Teacher Portal Access' : targetRole === 'admin' ? 'Admin Access' : 'Student Access'}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Authenticate to switch active profile to <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">{targetRole}</span>.
        </p>

        {errorMsg && (
          <div className="mb-4 p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 text-rose-600 dark:text-rose-300 text-xs font-bold text-left">
            {errorMsg}
          </div>
        )}

        {/* Interactive Prototype Biometric Button */}
        <button
          onClick={handleSimulatedBiometricTouch}
          disabled={isScanning || isSubmitting}
          className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-95 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 mb-3 cursor-pointer active:scale-95 transition"
        >
          <Fingerprint className={`w-4 h-4 ${isScanning ? 'animate-pulse text-amber-300' : ''}`} />
          <span>{isScanning ? 'Simulating Sensor Check...' : 'Prototype Demo: Fast Touch'}</span>
        </button>

        <div className="relative my-3 flex items-center justify-center">
          <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          <span className="absolute bg-white dark:bg-slate-900 px-3 text-[10px] font-bold text-slate-400 uppercase">
            Or Enter Security PIN
          </span>
        </div>

        {/* PIN Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-3">
          <input
            type="password"
            maxLength={10}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder={targetRole === 'parent' ? 'Parent PIN (default 1234)' : targetRole === 'instructor' ? 'Teacher PIN (1234)' : 'Enter 4-digit PIN'}
            className="w-full text-center tracking-widest text-lg font-mono py-2 px-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition cursor-pointer"
          >
            {isSubmitting ? 'Verifying...' : 'Verify PIN & Continue'}
          </button>
        </form>

        <div className="mt-4 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-[10px] text-slate-400 leading-tight text-center">
          <span>⚠️ Biometric simulation is an interface prototype. Production relies on server-side password hashing and COPPA parental consent.</span>
        </div>
      </div>
    </div>
  );
};
