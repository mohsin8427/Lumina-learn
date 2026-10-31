import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { ArrowLeft, Volume2, RefreshCw, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';

interface MathGameProps {
  onBack: () => void;
}

export const MathGame: React.FC<MathGameProps> = ({ onBack }) => {
  const { activeStudent, addStars, unlockBadge, readAloud, updateStudent, recordActivityAttempt } = useApp();
  const grade = activeStudent.gradeLevel;

  const mathTopic =
    grade === 'pre-primary'
      ? 'Star Bubble Counting (1-5)'
      : grade === 'primary'
      ? 'Fraction Pizza Slices & Halves'
      : grade === 'middle-school'
      ? 'Two-Step Algebraic Equations (ax + b = c)'
      : 'Calculus: Limits & Derivatives';

  // Grade-dependent game modes:
  // Pre-primary: Bubble Count (Pop numbers 1 to 5 or count animals)
  // Primary: Fraction Pizza Maker (Slices & targets)
  // Middle & High: Algebra & Logic sprint

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [round, setRound] = useState(1);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // Pre-primary bubble count state
  const [targetCount, setTargetCount] = useState(4);
  const [poppedBubbles, setPoppedBubbles] = useState<number[]>([]);

  // Primary fraction state
  const [fractionTarget, setFractionTarget] = useState<{ numerator: number; denominator: number }>({
    numerator: 3,
    denominator: 4,
  });
  const [selectedSlices, setSelectedSlices] = useState<number[]>([]);

  // Middle/High algebra state
  const [algebraQuestion, setAlgebraQuestion] = useState<{
    prompt: string;
    options: number[];
    answer: number;
    explanation: string;
  }>({
    prompt: 'Solve for x: 2x + 6 = 18',
    options: [4, 6, 8, 12],
    answer: 6,
    explanation: '2x = 18 - 6 => 2x = 12 => x = 6',
  });

  const generateNewRound = () => {
    setFeedbackMsg(null);
    if (grade === 'pre-primary') {
      const nextTarget = Math.floor(Math.random() * 4) + 3; // 3 to 6
      setTargetCount(nextTarget);
      setPoppedBubbles([]);
      readAloud(`Pop exactly ${nextTarget} stars!`);
    } else if (grade === 'primary') {
      const denoms = [4, 6, 8];
      const d = denoms[Math.floor(Math.random() * denoms.length)];
      const n = Math.floor(Math.random() * (d - 1)) + 1;
      setFractionTarget({ numerator: n, denominator: d });
      setSelectedSlices([]);
      readAloud(`Select ${n} out of ${d} pizza slices!`);
    } else {
      // Middle & High
      const a = Math.floor(Math.random() * 5) + 2;
      const x = Math.floor(Math.random() * 8) + 2;
      const b = Math.floor(Math.random() * 10) + 1;
      const c = a * x + b;
      const opts = Array.from(new Set([x, x - 2, x + 2, x + 3])).slice(0, 4);
      opts.sort(() => Math.random() - 0.5);
      setAlgebraQuestion({
        prompt: `Solve for x: ${a}x + ${b} = ${c}`,
        options: opts,
        answer: x,
        explanation: `${a}x = ${c - b} => x = ${x}`,
      });
      readAloud(`Solve for x: ${a}x plus ${b} equals ${c}`);
    }
  };

  useEffect(() => {
    generateNewRound();
  }, [grade]);

  // Pre-primary bubble handler
  const handleBubbleClick = (index: number) => {
    if (poppedBubbles.includes(index)) return;
    sounds.playPop();
    const nextPopped = [...poppedBubbles, index];
    setPoppedBubbles(nextPopped);
    readAloud(`${nextPopped.length}`);

    if (nextPopped.length === targetCount) {
      sounds.playCelebration();
      setFeedbackMsg(`Awesome! You counted ${targetCount} stars!`);
      addStars(15);
      setScore((s) => s + 15);
      setStreak((st) => st + 1);

      recordActivityAttempt({
        studentId: activeStudent.id,
        subject: 'math',
        topic: mathTopic,
        gradeLevel: activeStudent.gradeLevel,
        activityType: 'interactive_game',
        totalQuestions: 1,
        correctAnswers: 1,
        score: 100,
        hintsUsed: 0,
        timeSpentSeconds: 35,
      });

      if (streak >= 2) {
        unlockBadge('badge-bubble-pop');
      }

      setTimeout(() => {
        setRound((r) => r + 1);
        generateNewRound();
      }, 1600);
    } else if (nextPopped.length > targetCount) {
      sounds.playGentleBoing();
      setFeedbackMsg(`Oops, that's more than ${targetCount}. Let's reset!`);
      recordActivityAttempt({
        studentId: activeStudent.id,
        subject: 'math',
        topic: mathTopic,
        gradeLevel: activeStudent.gradeLevel,
        activityType: 'interactive_game',
        totalQuestions: 1,
        correctAnswers: 0,
        score: 0,
        hintsUsed: 1,
        timeSpentSeconds: 20,
      });
      setTimeout(() => {
        setPoppedBubbles([]);
        setFeedbackMsg(null);
      }, 1200);
    }
  };

  // Fraction slice toggle
  const toggleSlice = (idx: number) => {
    sounds.playPop();
    setSelectedSlices((prev) => {
      const next = prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx];
      return next;
    });
  };

  const verifyFraction = () => {
    if (selectedSlices.length === fractionTarget.numerator) {
      sounds.playCelebration();
      setFeedbackMsg(`Correct! ${fractionTarget.numerator}/${fractionTarget.denominator} pizza ready!`);
      addStars(20);
      setScore((s) => s + 20);
      setStreak((st) => st + 1);

      recordActivityAttempt({
        studentId: activeStudent.id,
        subject: 'math',
        topic: mathTopic,
        gradeLevel: activeStudent.gradeLevel,
        activityType: 'interactive_game',
        totalQuestions: 1,
        correctAnswers: 1,
        score: 100,
        hintsUsed: 0,
        timeSpentSeconds: 45,
      });

      if (streak >= 2) {
        unlockBadge('badge-math-whiz');
      }

      setTimeout(() => {
        setRound((r) => r + 1);
        generateNewRound();
      }, 1600);
    } else {
      sounds.playGentleBoing();
      setFeedbackMsg(
        `Not quite! You selected ${selectedSlices.length} slices, but we need ${fractionTarget.numerator}. Try again!`
      );
      recordActivityAttempt({
        studentId: activeStudent.id,
        subject: 'math',
        topic: mathTopic,
        gradeLevel: activeStudent.gradeLevel,
        activityType: 'interactive_game',
        totalQuestions: 1,
        correctAnswers: 0,
        score: 0,
        hintsUsed: 1,
        timeSpentSeconds: 30,
      });
    }
  };

  // Algebra option select
  const handleAlgebraSelect = (val: number) => {
    if (val === algebraQuestion.answer) {
      sounds.playCelebration();
      setFeedbackMsg(`Excellent logic! x = ${val}`);
      addStars(25);
      setScore((s) => s + 25);
      setStreak((st) => st + 1);

      recordActivityAttempt({
        studentId: activeStudent.id,
        subject: 'math',
        topic: mathTopic,
        gradeLevel: activeStudent.gradeLevel,
        activityType: 'interactive_game',
        totalQuestions: 1,
        correctAnswers: 1,
        score: 100,
        hintsUsed: 0,
        timeSpentSeconds: 50,
      });

      setTimeout(() => {
        setRound((r) => r + 1);
        generateNewRound();
      }, 1600);
    } else {
      sounds.playGentleBoing();
      setFeedbackMsg(`Try again! Hint: subtract the constant first.`);
      recordActivityAttempt({
        studentId: activeStudent.id,
        subject: 'math',
        topic: mathTopic,
        gradeLevel: activeStudent.gradeLevel,
        activityType: 'interactive_game',
        totalQuestions: 1,
        correctAnswers: 0,
        score: 0,
        hintsUsed: 1,
        timeSpentSeconds: 40,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hub</span>
        </button>

        <div className="flex items-center gap-4 text-sm font-bold">
          <div className="flex items-center gap-1.5 text-amber-500 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-xl">
            <Sparkles className="w-4 h-4" />
            <span>Score: {score}</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-xl">
            <Trophy className="w-4 h-4" />
            <span>Streak: {streak} 🔥</span>
          </div>
        </div>
      </div>

      {/* Title & Speech narration */}
      <div className="my-6 text-center">
        <div className="inline-flex items-center gap-2 mb-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-fun">
            {grade === 'pre-primary'
              ? '⭐ Counting Star Safari'
              : grade === 'primary'
              ? '🍕 Fraction Pizza Factory'
              : '📐 Adaptive Algebra & Geometry Sprint'}
          </h2>
          <button
            onClick={() => {
              if (grade === 'pre-primary') {
                readAloud(`Pop exactly ${targetCount} stars! You have popped ${poppedBubbles.length}`);
              } else if (grade === 'primary') {
                readAloud(`Select ${fractionTarget.numerator} out of ${fractionTarget.denominator} slices.`);
              } else {
                readAloud(algebraQuestion.prompt);
              }
            }}
            title="Read Question Aloud"
            className="p-2 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 hover:scale-110 active:scale-95 transition"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">
          {grade === 'pre-primary'
            ? `Tap to pop ${targetCount} golden stars! Count as you pop.`
            : grade === 'primary'
            ? `Chef! Make a pizza with exactly ${fractionTarget.numerator}/${fractionTarget.denominator} portion.`
            : `Challenge your problem-solving speed with step-by-step mathematical reasoning.`}
        </p>
      </div>

      {/* FEEDBACK BANNER */}
      {feedbackMsg && (
        <div className="mb-6 p-4 text-center rounded-2xl font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800 animate-soft-bounce">
          {feedbackMsg}
        </div>
      )}

      {/* GAMEPLAY CANVAS */}
      {/* 1. Pre-Primary Mode */}
      {grade === 'pre-primary' && (
        <div className="flex flex-col items-center justify-center py-6">
          <div className="flex items-center gap-3 p-4 px-6 rounded-[28px] bg-gradient-to-r from-amber-100 to-yellow-200 dark:from-amber-950 dark:to-yellow-950/60 border-2 border-amber-300 dark:border-amber-700 shadow-sm mb-6">
            <span className="text-3xl animate-bounce">🦁</span>
            <div className="text-center sm:text-left">
              <span className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 block">
                Leo's Counting Quest
              </span>
              <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-white font-fun">
                Pop <span className="text-3xl text-amber-600 font-black">{targetCount}</span> Bubbles!
                <span className="text-sm font-bold text-slate-600 dark:text-slate-400 ml-2">
                  (Popped: {poppedBubbles.length}/{targetCount})
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-5 p-6 bg-sky-50 dark:bg-slate-800/80 rounded-[36px] border-3 border-sky-200 dark:border-slate-700 w-full max-w-xl shadow-inner">
            {[
              { id: 0, color: 'from-[#FF70A6] to-[#E05780]', border: 'border-[#C43867]', icon: '⭐' },
              { id: 1, color: 'from-[#FF9F1C] to-[#F3722C]', border: 'border-[#C95318]', icon: '🌟' },
              { id: 2, color: 'from-[#FFD166] to-[#FFB703]', border: 'border-[#FB8500]', icon: '✨' },
              { id: 3, color: 'from-[#06D6A0] to-[#049A70]', border: 'border-[#026C4E]', icon: '🎈' },
              { id: 4, color: 'from-[#70D6FF] to-[#38B6FF]', border: 'border-[#0096C7]', icon: '🫧' },
              { id: 5, color: 'from-[#9D4EDD] to-[#7B2CBF]', border: 'border-[#5A189A]', icon: '⭐' },
              { id: 6, color: 'from-[#FF5964] to-[#E03A46]', border: 'border-[#B7232E]', icon: '🌟' },
              { id: 7, color: 'from-[#3A86FF] to-[#0056D2]', border: 'border-[#003B99]', icon: '🎈' },
            ].map((bubble, idx) => {
              const isPopped = poppedBubbles.includes(idx);
              const popIndex = poppedBubbles.indexOf(idx) + 1;

              return (
                <button
                  key={idx}
                  onClick={() => handleBubbleClick(idx)}
                  disabled={isPopped}
                  className={`h-24 md:h-28 rounded-[28px] flex flex-col items-center justify-center font-black transition-all transform border-b-[6px] active:border-b-0 active:translate-y-1.5 ${
                    isPopped
                      ? 'bg-slate-200 dark:bg-slate-700/60 border-slate-300 dark:border-slate-600 scale-90 opacity-40 cursor-default'
                      : `bg-gradient-to-b ${bubble.color} ${bubble.border} text-white shadow-lg hover:scale-110 active:scale-95 cursor-pointer`
                  }`}
                >
                  {isPopped ? (
                    <div className="flex flex-col items-center">
                      <span className="text-lg">💥</span>
                      <span className="text-xs font-black text-slate-500 font-fun">#{popIndex}</span>
                    </div>
                  ) : (
                    <>
                      <span className="text-4xl filter drop-shadow animate-pulse">{bubble.icon}</span>
                      <span className="text-xs font-black font-fun tracking-wider mt-1 drop-shadow">
                        POP!
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Primary Fraction Pizza */}
      {grade === 'primary' && (
        <div className="flex flex-col items-center justify-center py-6">
          <div className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-3">
            <span>Target:</span>
            <span className="px-4 py-1.5 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-300 text-2xl font-black">
              {fractionTarget.numerator} / {fractionTarget.denominator}
            </span>
          </div>

          {/* Pizza circle representation */}
          <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full border-8 border-amber-800/30 bg-amber-100 dark:bg-amber-950/40 p-4 shadow-inner flex items-center justify-center overflow-hidden mb-6">
            <div className="grid grid-cols-2 gap-2 w-full h-full">
              {Array.from({ length: fractionTarget.denominator }).map((_, idx) => {
                const isSelected = selectedSlices.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleSlice(idx)}
                    className={`rounded-2xl transition-all border-2 flex items-center justify-center font-bold ${
                      isSelected
                        ? 'bg-rose-500 border-rose-600 text-white shadow-md scale-95'
                        : 'bg-amber-200/60 dark:bg-amber-900/30 border-amber-300 text-amber-800 dark:text-amber-200 hover:bg-amber-300/60'
                    }`}
                  >
                    🍕 Slice {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSelectedSlices([])}
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
            >
              Reset Slices
            </button>
            <button
              onClick={verifyFraction}
              className="px-6 py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-95 shadow-md active:scale-95 transition"
            >
              Check Pizza Recipe
            </button>
          </div>
        </div>
      )}

      {/* 3. Middle & High School Algebra */}
      {(grade === 'middle-school' || grade === 'high-school') && (
        <div className="py-6 max-w-xl mx-auto">
          <div className="p-6 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 text-center mb-6">
            <div className="text-xs uppercase font-bold text-indigo-500 mb-2">Equation Balance Scale</div>
            <div className="text-2xl md:text-3xl font-mono font-bold text-slate-900 dark:text-white mb-4">
              {algebraQuestion.prompt}
            </div>

            {/* Visual Balance Scale */}
            <div className="max-w-md mx-auto p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col items-center">
              <div className="text-4xl mb-1 select-none">⚖️</div>
              <div className="w-full flex justify-between items-center text-xs font-mono font-bold px-4">
                <span className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  Left Pan: [ {algebraQuestion.prompt.split('=')[0].replace('Solve for x:', '').trim()} ]
                </span>
                <span className="text-slate-400">=== BALANCED ===</span>
                <span className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Right Pan: [ {algebraQuestion.prompt.split('=')[1]?.trim() || 'Target'} ]
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {algebraQuestion.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleAlgebraSelect(opt)}
                className="py-4 px-6 rounded-2xl text-xl font-bold bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 text-slate-800 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-700/60 transition shadow-sm active:scale-95"
              >
                x = {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer helpers */}
      <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>Adaptive Difficulty: {activeStudent.adaptiveDifficulty.math.toUpperCase()}</span>
        <button
          onClick={generateNewRound}
          className="flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>New Problem</span>
        </button>
      </div>
    </div>
  );
};
