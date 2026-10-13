import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { Fingerprint, Lock, ShieldCheck, X, CheckCircle2 } from 'lucide-react';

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
  const { verifyBiometric, verifyPin, activeStudent, parentSettings } = useApp();
  const [pinInput, setPinInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleBiometricTouch = async () => {
    sounds.playPop();
    setIsScanning(true);
    setErrorMsg(null);

    // Simulate instant secure biometric verification
    setTimeout(async () => {
      const ok = await verifyBiometric();
      setIsScanning(false);
      if (ok) {
        sounds.playStarChime();
        onSuccess();
      } else {
        sounds.playGentleBoing();
        setErrorMsg('Biometric sensor could not verify identity. Please enter PIN.');
      }
    }, 1000);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (targetRole === 'parent' || targetRole === 'admin') {
      if (verifyPin(pinInput, 'parent')) {
        sounds.playStarChime();
        onSuccess();
      } else {
        sounds.playGentleBoing();
        setErrorMsg('Incorrect Parent PIN. (Default is 1234)');
      }
    } else {
      if (verifyPin(pinInput, 'student')) {
        sounds.playStarChime();
        onSuccess();
      } else {
        sounds.playGentleBoing();
        setErrorMsg(`Incorrect Student PIN for ${activeStudent.name}.`);
      }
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

        <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center mb-4">
          <Fingerprint className="w-8 h-8" />
        </div>

        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-fun mb-1">
          Secure Biometric / PIN Auth
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          Accessing {targetRole.toUpperCase()} account with encrypted COPPA privacy standards.
        </p>

        {errorMsg && (
          <div className="mb-4 p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 text-rose-600 dark:text-rose-300 text-xs font-bold">
            {errorMsg}
          </div>
        )}

        {/* Biometric Touch Button */}
        <button
          onClick={handleBiometricTouch}
          disabled={isScanning}
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-95 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 mb-4 cursor-pointer active:scale-95 transition"
        >
          <Fingerprint className={`w-5 h-5 ${isScanning ? 'animate-pulse text-amber-300' : ''}`} />
          <span>{isScanning ? 'Scanning Fingerprint / Face...' : 'Touch ID / Face ID Biometric'}</span>
        </button>

        <div className="relative my-4 flex items-center justify-center">
          <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          <span className="absolute bg-white dark:bg-slate-900 px-3 text-[11px] font-bold text-slate-400 uppercase">
            Or Enter PIN
          </span>
        </div>

        {/* PIN Form */}
        <form onSubmit={handlePinSubmit} className="space-y-3">
          <input
            type="password"
            maxLength={6}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder={targetRole === 'parent' ? 'Enter Parent PIN (1234)' : 'Enter 4-digit PIN'}
            className="w-full text-center tracking-widest text-xl font-mono py-2.5 px-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition"
          >
            Verify Security PIN
          </button>
        </form>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Encrypted Secure Enclave Storage</span>
        </div>
      </div>
    </div>
  );
};
