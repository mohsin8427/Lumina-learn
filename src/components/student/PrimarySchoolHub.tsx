import React from 'react';
import { useApp } from '../../context/AppContext';
import { Subject } from '../../types';
import { sounds } from '../../utils/audio';
import { AdaptiveRecommendationsCard } from './AdaptiveRecommendationsCard';
import { CurriculumChapterBrowser } from './CurriculumChapterBrowser';
import {
  Sparkles,
  BookOpen,
  Calculator,
  Code,
  Flame,
  Award,
  Download,
  Volume2,
  ChevronRight,
  Compass,
  Trophy,
} from 'lucide-react';

export const PrimarySchoolHub: React.FC = () => {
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
      title: 'Fraction Pizza & Math Sprints',
      tag: 'Grades 1–5 Math',
      description: 'Hands-on fraction slices, multiplication tables, and mental math sprints.',
      icon: '🍕',
      color: 'text-amber-500',
      bgGradient: 'from-amber-400 to-orange-500',
      gameId: 'math-core',
    },
    {
      id: 'english',
      title: 'Chapter Book & Reading Fluency',
      tag: 'Reading Lab',
      description: 'Story read-aloud pacing with live WPM tracking and comprehension checks.',
      icon: '📖',
      color: 'text-emerald-500',
      bgGradient: 'from-emerald-400 to-teal-500',
      gameId: 'reading-fluency',
    },
    {
      id: 'typing',
      title: 'Keyboard Ninja Speed Sprint',
      tag: 'Typing Fluency',
      description: 'Falling words arcade building touch-typing confidence and accuracy.',
      icon: '⚡',
      color: 'text-violet-500',
      bgGradient: 'from-violet-400 to-purple-500',
      gameId: 'typing-sprint',
    },
    {
      id: 'coding',
      title: 'Robo-Code Pathfinder Mazes',
      tag: 'Junior Coding',
      description: 'Visual step commands, loops, and gem collection logic puzzles.',
      icon: '🤖',
      color: 'text-pink-500',
      bgGradient: 'from-pink-400 to-rose-500',
      gameId: 'coding-bot',
    },
    {
      id: 'science',
      title: 'Nature & Plant Ecosystem Lab',
      tag: 'Discovery Science',
      description: 'Photosynthesis balance and real-time plant growth experiments.',
      icon: '🌱',
      color: 'text-teal-500',
      bgGradient: 'from-teal-400 to-cyan-500',
      gameId: 'science-lab',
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
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-emerald-100 via-teal-50 to-amber-50 dark:from-slate-900 dark:via-emerald-950/30 dark:to-slate-900 border-2 border-emerald-300 dark:border-emerald-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-4xl shadow-md select-none">
            {activeStudent.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider bg-emerald-200 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">
                🚀 Primary School (Grades 1–5)
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-bold hidden sm:inline">
                {activeStudent.className || 'Class 4-B STEM Adventurers'}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-fun mt-1 flex items-center gap-2">
              <span>Welcome, {activeStudent.name}!</span>
              <button
                onClick={() =>
                  readAloud(
                    `Welcome to Primary School class, ${activeStudent.name}! You are in ${activeStudent.className || 'Primary School'}.`
                  )
                }
                className="p-1 rounded-lg text-slate-400 hover:text-emerald-600"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Teacher: <strong>{activeStudent.teacherLead || 'Mr. David Sterling'}</strong> · Adaptive Explorer Path Active
            </p>
          </div>
        </div>

        {/* Primary Stats Tray */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-900 text-amber-600 dark:text-amber-400 font-bold text-xs shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Stars</div>
              <div className="text-base font-black">{activeStudent.stars}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-900 text-rose-600 dark:text-rose-400 font-bold text-xs shadow-sm">
            <Flame className="w-4 h-4 text-rose-500" />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Streak</div>
              <div className="text-base font-black">{activeStudent.streakDays} Days</div>
            </div>
          </div>

          <button
            onClick={() => setCurrentView('pet-room')}
            className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold text-xs shadow-md hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="text-lg">🦊</span>
            <span className="hidden sm:inline">My Study Pet</span>
          </button>
        </div>
      </div>

      {/* Primary Quick Launch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => setCurrentView('quests')}
          className="p-4 rounded-3xl bg-amber-50 dark:bg-slate-800 border-2 border-amber-300 dark:border-amber-800 flex items-center justify-between text-left hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎯</span>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white font-fun">
                Daily Adventure Quests
              </div>
              <div className="text-xs text-amber-600 font-bold">Open Daily Reward Chest 🎁</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-amber-500" />
        </button>

        <button
          onClick={() => setCurrentView('tracing')}
          className="p-4 rounded-3xl bg-purple-50 dark:bg-slate-800 border-2 border-purple-300 dark:border-purple-800 flex items-center justify-between text-left hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">✍️</span>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white font-fun">
                Handwriting & Tracing Lab
              </div>
              <div className="text-xs text-purple-600 font-bold">Magic Finger Ink & Blends</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-purple-500" />
        </button>

        <button
          onClick={() => setCurrentView('study-session')}
          className="p-4 rounded-3xl bg-sky-50 dark:bg-slate-800 border-2 border-sky-300 dark:border-sky-800 flex items-center justify-between text-left hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">👥</span>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white font-fun">
                Class 4-B Peer Squad
              </div>
              <div className="text-xs text-sky-600 font-bold">Study with Classmates Live</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-sky-500" />
        </button>

        <button
          onClick={() => setCurrentView('rhymes')}
          className="p-4 rounded-3xl bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-950/40 dark:to-pink-950/40 border-2 border-purple-300 dark:border-purple-800 flex items-center justify-between text-left hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎵</span>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white font-fun">
                Rhyme Sing-Along Room
              </div>
              <div className="text-xs text-purple-600 font-bold">Twinkle Star, Bus, Sheep</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-purple-500" />
        </button>
      </div>

      {/* ADAPTIVE LEARNING RECOMMENDATIONS & MASTERY MAP */}
      <AdaptiveRecommendationsCard />

      {/* CBSE/NCERT OFFICIAL CURRICULUM CHAPTERS & LESSONS */}
      <CurriculumChapterBrowser
        gradeLevel={activeStudent.gradeLevel}
        boardCode={activeStudent.boardCode || 'CBSE'}
      />

      {/* PRIMARY SUBJECT MODULES GRID */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-fun">
            Primary Curriculum Quests
          </h2>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Elementary Standards Aligned
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjectsConfig.map((sub) => {
            const mastery = activeStudent.subjectMastery[sub.id] || 75;
            const isDownloaded = activeStudent.offlineDownloads.includes(sub.id);

            return (
              <div
                key={sub.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-4xl p-2 rounded-2xl bg-slate-50 dark:bg-slate-800">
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

                  <span className="text-[10px] uppercase font-black text-emerald-600 dark:text-emerald-400">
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
                      <span>Mastery Progress</span>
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
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-slate-900 hover:bg-emerald-600 dark:bg-slate-800 dark:hover:bg-emerald-600 transition flex items-center justify-center gap-2 text-sm shadow-sm active:scale-95 cursor-pointer"
                >
                  <span>Start Mission</span>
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
