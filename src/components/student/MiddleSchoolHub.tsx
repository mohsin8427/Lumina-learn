import React from 'react';
import { useApp } from '../../context/AppContext';
import { Subject } from '../../types';
import { sounds } from '../../utils/audio';
import { AdaptiveRecommendationsCard } from './AdaptiveRecommendationsCard';
import { CurriculumChapterBrowser } from './CurriculumChapterBrowser';
import {
  Sparkles,
  Flame,
  Award,
  Download,
  Volume2,
  ChevronRight,
  Terminal,
  Cpu,
  Atom,
  Users,
  FlaskConical,
} from 'lucide-react';

export const MiddleSchoolHub: React.FC = () => {
  const {
    activeStudent,
    startInteractiveGame,
    readAloud,
    isOffline,
    updateStudent,
    setCurrentView,
  } = useApp();

  const subjectsConfig: {
    id: Subject;
    title: string;
    tag: string;
    description: string;
    icon: string;
    color: string;
    bgGradient: string;
    gameId: string;
  }[] = [
    {
      id: 'math',
      title: 'Algebraic Equations & Balance Scale',
      tag: 'Middle STEM Math',
      description: 'Solve multi-step linear equations, variables, and balance scale geometry.',
      icon: '⚖️',
      color: 'text-indigo-500',
      bgGradient: 'from-indigo-500 to-blue-600',
      gameId: 'math-core',
    },
    {
      id: 'science',
      title: 'Photosynthesis & Closed Circuit Lab',
      tag: 'Experimental Science',
      description: 'Variable manipulation: CO₂, light intensity, voltage, and circuit continuity.',
      icon: '🔬',
      color: 'text-cyan-500',
      bgGradient: 'from-cyan-500 to-teal-600',
      gameId: 'science-lab',
    },
    {
      id: 'coding',
      title: 'Algorithmic Sequences & Logic Loops',
      tag: 'Computational Thinking',
      description: 'Conditional branching, nested loops, and bot route optimization algorithms.',
      icon: '💻',
      color: 'text-purple-500',
      bgGradient: 'from-purple-500 to-indigo-600',
      gameId: 'coding-bot',
    },
    {
      id: 'english',
      title: 'Scientific Text Analysis & Fluency',
      tag: 'Literacy & Rhetoric',
      description: 'Mars Rover expedition texts, vocabulary analysis, and reading speed pacing.',
      icon: '📜',
      color: 'text-rose-500',
      bgGradient: 'from-rose-500 to-pink-600',
      gameId: 'reading-fluency',
    },
    {
      id: 'typing',
      title: 'Vocabulary & Coding Speed Sprint',
      tag: 'Typing Fluency (40+ WPM)',
      description: 'Technical vocabulary speed trials with real-time accuracy scoring.',
      icon: '⚡',
      color: 'text-amber-500',
      bgGradient: 'from-amber-500 to-orange-600',
      gameId: 'typing-sprint',
    },
  ];

  const handleDownloadOfflineLesson = (subjectId: string) => {
    sounds.playPop();
    const isDownloaded = activeStudent.offlineDownloads.includes(subjectId);
    const updated = isDownloaded
      ? activeStudent.offlineDownloads.filter((id) => id !== subjectId)
      : [...activeStudent.offlineDownloads, subjectId];
    updateStudent({ offlineDownloads: updated });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Tier Identification Banner */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-indigo-100 via-purple-50 to-sky-50 dark:from-slate-900 dark:via-indigo-950/40 dark:to-slate-900 border-2 border-indigo-300 dark:border-indigo-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-4xl shadow-md select-none">
            {activeStudent.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider bg-indigo-200 dark:bg-indigo-900/60 text-indigo-900 dark:text-indigo-200">
                🔬 Middle School (Grades 6–8)
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-bold hidden sm:inline">
                {activeStudent.className || 'Class 7-Alpha · Discovery Guild'}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-fun mt-1 flex items-center gap-2">
              <span>{activeStudent.name}'s Discovery Terminal</span>
              <button
                onClick={() =>
                  readAloud(
                    `Welcome to Middle School Terminal, ${activeStudent.name}! You are in ${activeStudent.className || 'Middle School'}.`
                  )
                }
                className="p-1 rounded-lg text-slate-400 hover:text-indigo-600"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Lead Faculty: <strong>{activeStudent.teacherLead || 'Dr. Helen Zhao'}</strong> · STEM Discovery Guild
            </p>
          </div>
        </div>

        {/* Middle Stats Tray */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-900 text-indigo-600 dark:text-indigo-400 font-bold text-xs shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Stars</div>
              <div className="text-base font-black">{activeStudent.stars}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-900 text-rose-600 dark:text-rose-400 font-bold text-xs shadow-sm">
            <Flame className="w-4 h-4 text-rose-500" />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Streak</div>
              <div className="text-base font-black">{activeStudent.streakDays} Days</div>
            </div>
          </div>

          <button
            onClick={() => setCurrentView('study-session')}
            className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition cursor-pointer"
          >
            <Users className="w-4 h-4" />
            <span>Collab Room</span>
          </button>
        </div>
      </div>

      {/* Middle School Featured Quests Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white font-fun">
                Photosynthesis Experiment Lab
              </div>
              <div className="text-xs text-slate-500">
                Interactive equilibrium simulation & circuit continuity
              </div>
            </div>
          </div>
          <button
            onClick={() => startInteractiveGame('science', 'science-lab')}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-600 text-white hover:bg-cyan-700 shadow-sm transition"
          >
            Open Lab
          </button>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white font-fun">
                Class 7-Alpha Group Sprint
              </div>
              <div className="text-xs text-slate-500">
                Collaborative team quiz & shared star pool with study buddies
              </div>
            </div>
          </div>
          <button
            onClick={() => setCurrentView('study-session')}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 shadow-sm transition"
          >
            Join Room
          </button>
        </div>
      </div>

      {/* ADAPTIVE LEARNING RECOMMENDATIONS & MASTERY MAP */}
      <AdaptiveRecommendationsCard />

      {/* CBSE/NCERT OFFICIAL CURRICULUM CHAPTERS & LESSONS */}
      <CurriculumChapterBrowser
        gradeLevel={activeStudent.gradeLevel}
        boardCode={activeStudent.boardCode || 'CBSE'}
      />

      {/* MIDDLE SCHOOL SUBJECTS GRID */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-fun">
            Middle Years STEM & Humanities Modules
          </h2>
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
            Grades 6–8 Standard Track
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjectsConfig.map((sub) => {
            const mastery = activeStudent.subjectMastery[sub.id] || 85;
            const isDownloaded = activeStudent.offlineDownloads.includes(sub.id);

            return (
              <div
                key={sub.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl p-2 rounded-2xl bg-slate-50 dark:bg-slate-800">
                      {sub.icon}
                    </span>
                    <button
                      onClick={() => handleDownloadOfflineLesson(sub.id)}
                      className={`p-2 rounded-xl transition ${
                        isDownloaded
                          ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950'
                          : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                      }`}
                      title={isDownloaded ? 'Downloaded for offline' : 'Download lesson'}
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-[10px] uppercase font-black text-indigo-600 dark:text-indigo-400">
                    {sub.tag}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun mt-0.5">
                    {sub.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4 leading-relaxed">
                    {sub.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                      <span>Curriculum Mastery</span>
                      <span>{mastery}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${mastery}%` }}
                        className={`h-full bg-gradient-to-r ${sub.bgGradient}`}
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => startInteractiveGame(sub.id, sub.gameId)}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition flex items-center justify-center gap-2 text-sm shadow-sm active:scale-95 cursor-pointer"
                >
                  <span>Launch Module</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
