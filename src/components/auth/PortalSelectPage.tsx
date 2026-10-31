import React from 'react';
import { useApp } from '../../context/AppContext';
import { sounds, speakText } from '../../utils/audio';
import {
  Sparkles,
  Shield,
  GraduationCap,
  Settings,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Award,
  Lock,
} from 'lucide-react';

interface PortalSelectPageProps {
  onSelectStudent: () => void;
  onSelectParent: () => void;
  onSelectTeacher: () => void;
  onSelectAdmin: () => void;
}

export const PortalSelectPage: React.FC<PortalSelectPageProps> = ({
  onSelectStudent,
  onSelectParent,
  onSelectTeacher,
  onSelectAdmin,
}) => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[75vh]">
      {/* Academy Brand Hero */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-black mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>LuminaLearn Adaptive Kids Academy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-fun tracking-tight leading-tight">
          Welcome to Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600">Learning Portal</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 font-medium">
          Choose your dedicated portal to access personalized CBSE/NCERT curriculum, adaptive challenges, and parental controls.
        </p>
      </div>

      {/* Primary Portals: Student vs Parent */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mb-10">
        {/* Student Portal Card */}
        <div
          onClick={() => {
            sounds.playPop();
            speakText('Welcome to the Student Academy!');
            onSelectStudent();
          }}
          className="group relative bg-white dark:bg-slate-900 rounded-3xl p-7 border-2 border-slate-200/90 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-xl hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden hover:-translate-y-1"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-400/20 via-rose-400/10 to-transparent rounded-bl-full pointer-events-none" />

          <div>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center text-white text-3xl shadow-md mb-5 group-hover:scale-110 transition-transform">
              🎒
            </div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Pre-K to Grade 12
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-fun mb-2">
              Student Academy
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Interactive CBSE/NCERT lessons, nursery rhymes, educational games, daily quests, and Ask Nemo AI Tutor.
            </p>

            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-500">✓</span>
                <span>Personalized curriculum & adaptive challenges</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-500">✓</span>
                <span>Ask Nemo (NVIDIA Nemotron AI Tutor)</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-500">✓</span>
                <span>Badges, star trophies, and study companions</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:underline">
              Enter Student Portal
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Parent Portal Card */}
        <div
          onClick={() => {
            sounds.playPop();
            onSelectParent();
          }}
          className="group relative bg-white dark:bg-slate-900 rounded-3xl p-7 border-2 border-slate-200/90 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-400 shadow-xl hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between overflow-hidden hover:-translate-y-1"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/20 via-teal-500/10 to-transparent rounded-bl-full pointer-events-none" />

          <div>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-600 to-indigo-600 flex items-center justify-center text-white text-3xl shadow-md mb-5 group-hover:scale-110 transition-transform">
              🛡️
            </div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Guardian Oversight
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-fun mb-2">
              Parent Portal
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Monitor verified ward mastery, set screen time limits, review printable worksheets, and manage COPPA consent.
            </p>

            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-500">✓</span>
                <span>Verified child progress & mastery charts</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-500">✓</span>
                <span>Daily screen time & bedtime locks</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-500">✓</span>
                <span>COPPA data security & ad-free environment</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:underline">
              Enter Parent Portal
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Educator and Administrator Options */}
      <div className="w-full max-w-xl p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="text-slate-500 dark:text-slate-400 font-semibold">
          School Faculty & Operations:
        </span>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              sounds.playPop();
              onSelectTeacher();
            }}
            className="font-bold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 cursor-pointer"
          >
            <GraduationCap className="w-4 h-4 text-indigo-500" />
            <span>Teacher Portal</span>
          </button>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <button
            onClick={() => {
              sounds.playPop();
              onSelectAdmin();
            }}
            className="font-bold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 cursor-pointer"
          >
            <Settings className="w-4 h-4 text-slate-500" />
            <span>Admin Portal</span>
          </button>
        </div>
      </div>
    </div>
  );
};
