import React, { useState } from 'react';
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
  Clock,
  Play,
  RotateCcw,
  CheckCircle2,
  FileText,
  Binary,
  GraduationCap,
} from 'lucide-react';

export const HighSchoolHub: React.FC = () => {
  const {
    activeStudent,
    startInteractiveGame,
    readAloud,
    isOffline,
    updateStudent,
    setCurrentView,
  } = useApp();

  // Focus Pomodoro sprint timer
  const [pomodoroMinutes, setPomodoroMinutes] = useState(25);
  const [pomodoroSeconds, setPomodoroSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        if (pomodoroSeconds > 0) {
          setPomodoroSeconds((s) => s - 1);
        } else if (pomodoroMinutes > 0) {
          setPomodoroMinutes((m) => m - 1);
          setPomodoroSeconds(59);
        } else {
          setIsTimerRunning(false);
          sounds.playCelebration();
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, pomodoroMinutes, pomodoroSeconds]);

  const togglePomodoro = () => {
    sounds.playPop();
    setIsTimerRunning(!isTimerRunning);
  };

  const resetPomodoro = () => {
    sounds.playPop();
    setIsTimerRunning(false);
    setPomodoroMinutes(25);
    setPomodoroSeconds(0);
  };

  const highSchoolSubjects: {
    id: Subject;
    title: string;
    courseCode: string;
    description: string;
    icon: string;
    color: string;
    gameId: string;
  }[] = [
    {
      id: 'math',
      title: 'Advanced Algebra & Mathematical Modeling',
      courseCode: 'MATH 301 · AP Honors',
      description: 'System of equations, matrix transformations, and multi-variable balance scale geometry.',
      icon: '📐',
      color: 'text-blue-500',
      gameId: 'math-core',
    },
    {
      id: 'science',
      title: 'Reaction Stoichiometry & Electrical Physics',
      courseCode: 'PHYS 202 · Laboratory',
      description: 'Photosynthetic molar balance, chemical equilibrium, and DC circuit continuity simulations.',
      icon: '⚡',
      color: 'text-amber-500',
      gameId: 'science-lab',
    },
    {
      id: 'coding',
      title: 'Algorithmic Efficiency & Data Structures',
      courseCode: 'CS 101 · Logic & Loops',
      description: 'Algorithmic time complexity, path traversal optimization, and debugging challenges.',
      icon: '💻',
      color: 'text-purple-500',
      gameId: 'coding-bot',
    },
    {
      id: 'english',
      title: 'Expository Rhetoric & Literary Analysis',
      courseCode: 'ENG 401 · Academic Prose',
      description: 'Quantum horizons passages, thesis synthesis, reading rate diagnostics, and comprehension.',
      icon: '📖',
      color: 'text-rose-500',
      gameId: 'reading-fluency',
    },
    {
      id: 'typing',
      title: 'High-Velocity Technical Transcription',
      courseCode: 'TECH 105 · 60+ WPM Target',
      description: 'Code syntax keywords, rapid typing endurance, and precision keystroke evaluation.',
      icon: '⌨️',
      color: 'text-emerald-500',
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
      {/* High School Collegiate Tier Header */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 text-white border-2 border-slate-700 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-slate-800 border border-slate-600 flex items-center justify-center text-4xl shadow-md select-none">
            {activeStudent.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/40">
                🎓 High School (Grades 9–12)
              </span>
              <span className="text-xs text-slate-400 font-bold hidden sm:inline">
                {activeStudent.className || 'Class 11-Honor · Collegiate Prep'}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold font-fun mt-1 flex items-center gap-2">
              <span>{activeStudent.name}'s Academic Station</span>
              <button
                onClick={() =>
                  readAloud(
                    `Welcome to High School Academic Station, ${activeStudent.name}! You are in ${activeStudent.className || 'High School'}.`
                  )
                }
                className="p-1 rounded-lg text-slate-400 hover:text-blue-400"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Faculty Advisor: <strong className="text-slate-200">{activeStudent.teacherLead || 'Prof. Marcus Vance'}</strong> · Collegiate Honors Track
            </p>
          </div>
        </div>

        {/* High School Metrics Tray */}
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-amber-400 font-bold text-xs">
            <Sparkles className="w-4 h-4" />
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-mono">Merit Stars</div>
              <div className="text-base font-black font-mono">{activeStudent.stars}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-rose-400 font-bold text-xs">
            <Flame className="w-4 h-4" />
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-mono">Streak</div>
              <div className="text-base font-black font-mono">{activeStudent.streakDays} Days</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-blue-400 font-bold text-xs">
            <GraduationCap className="w-4 h-4" />
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-mono">Academic Rank</div>
              <div className="text-base font-black font-mono">Top 5%</div>
            </div>
          </div>
        </div>
      </div>

      {/* FOCUS SPRINT & EXAM READINESS MODULE */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Pomodoro Focus Timer */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>Pomodoro Study Sprint</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">25m Block</span>
          </div>

          <div className="text-center py-2">
            <div className="text-4xl font-mono font-black text-slate-900 dark:text-white">
              {String(pomodoroMinutes).padStart(2, '0')}:{String(pomodoroSeconds).padStart(2, '0')}
            </div>
          </div>

          <div className="flex gap-2 mt-2">
            <button
              onClick={togglePomodoro}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                isTimerRunning
                  ? 'bg-rose-500 text-white hover:bg-rose-600'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isTimerRunning ? 'Pause Sprint' : 'Start Focus Sprint'}</span>
            </button>
            <button
              onClick={resetPomodoro}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SAT / AP Milestone Track */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Standardized Exam Readiness</span>
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              AP Calculus & Physics Benchmark
            </div>
            <p className="text-xs text-slate-500 mt-1">
              98% accuracy on stoichiometry balance & algebraic function models.
            </p>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-3">
            <div className="h-full bg-emerald-500 rounded-full w-[96%]" />
          </div>
        </div>

        {/* Study Pet Sanctuary link */}
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
              Study Companion
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-2xl">🦉</span>
              <span>Archie · Level 4 Companion</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Equipped with Smart Glasses & Wizard Robes.
            </p>
          </div>
          <button
            onClick={() => setCurrentView('pet-room')}
            className="w-full py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition mt-2"
          >
            Visit Sanctuary ➔
          </button>
        </div>
      </div>

      {/* ADAPTIVE LEARNING RECOMMENDATIONS & MASTERY MAP */}
      <AdaptiveRecommendationsCard />

      {/* CBSE/NCERT OFFICIAL SENIOR SECONDARY CURRICULUM */}
      <CurriculumChapterBrowser
        gradeLevel={activeStudent.gradeLevel}
        boardCode={activeStudent.boardCode || 'CBSE'}
        stream={activeStudent.academicStream || undefined}
      />

      {/* HIGH SCHOOL ACADEMIC CURRICULUM */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-fun">
            Collegiate Preparatory Curriculum
          </h2>
          <span className="text-xs font-mono font-bold text-slate-400">
            AP / College Board Standards
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {highSchoolSubjects.map((sub) => {
            const mastery = activeStudent.subjectMastery[sub.id] || 95;
            const isDownloaded = activeStudent.offlineDownloads.includes(sub.id);

            return (
              <div
                key={sub.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl p-2 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                      {sub.icon}
                    </span>
                    <button
                      onClick={() => handleDownloadOfflineLesson(sub.id)}
                      className={`p-2 rounded-xl transition ${
                        isDownloaded
                          ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950'
                          : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                      }`}
                      title={isDownloaded ? 'Cached offline' : 'Download lesson'}
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 uppercase">
                    {sub.courseCode}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white font-fun mt-0.5">
                    {sub.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4 leading-relaxed">
                    {sub.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                      <span className="font-mono">Mastery Rating</span>
                      <span className="font-mono font-black">{mastery}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${mastery}%` }}
                        className="h-full bg-blue-600 dark:bg-blue-500 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => startInteractiveGame(sub.id, sub.gameId)}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-slate-900 dark:bg-slate-800 hover:bg-blue-600 dark:hover:bg-blue-600 transition flex items-center justify-center gap-2 text-sm shadow-sm active:scale-95 cursor-pointer"
                >
                  <span>Launch Study Lab</span>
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
