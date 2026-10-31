import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { ArrowLeft, Zap, Trophy, RefreshCw, Sparkles, Volume2 } from 'lucide-react';

interface TypingGameProps {
  onBack: () => void;
}

interface TargetItem {
  id: string;
  word: string;
  xPercent: number; // 10 to 80%
  yPercent: number; // 0 to 90%
  speed: number;
}

const PRE_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'M', 'P', 'S', 'T'];
const PRIMARY_WORDS = ['CAT', 'SUN', 'TREE', 'STAR', 'JUMP', 'BLUE', 'BOOK', 'PLAY', 'MOON', 'FISH'];
const ADVANCED_WORDS = ['PLANET', 'GRAVITY', 'ALGORITHM', 'ECOSYSTEM', 'ENERGY', 'CIRCUIT', 'VARIABLE', 'COMPASS'];

export const TypingGame: React.FC<TypingGameProps> = ({ onBack }) => {
  const { activeStudent, addStars, unlockBadge, readAloud, recordActivityAttempt } = useApp();
  const grade = activeStudent.gradeLevel;

  const [inputVal, setInputVal] = useState('');
  const [activeItems, setActiveItems] = useState<TargetItem[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [gameOver, setGameOver] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input automatically
  useEffect(() => {
    inputRef.current?.focus();
  }, [isPlaying]);

  // Spawn words on ticker
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const spawnInterval = setInterval(() => {
      setActiveItems((prev) => {
        if (prev.length >= 4) return prev;

        let wordPool = PRIMARY_WORDS;
        if (grade === 'pre-primary') wordPool = PRE_LETTERS;
        else if (grade === 'middle-school' || grade === 'high-school') wordPool = ADVANCED_WORDS;

        const randomWord = wordPool[Math.floor(Math.random() * wordPool.length)];
        const newItem: TargetItem = {
          id: `item-${Date.now()}-${Math.random()}`,
          word: randomWord,
          xPercent: Math.floor(Math.random() * 65) + 10,
          yPercent: 0,
          speed: grade === 'pre-primary' ? 0.35 : grade === 'primary' ? 0.55 : 0.8,
        };
        return [...prev, newItem];
      });
    }, 2200);

    return () => clearInterval(spawnInterval);
  }, [isPlaying, gameOver, grade]);

  // Move items down slowly
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const moveInterval = setInterval(() => {
      setActiveItems((prev) => {
        let reachedBottom = false;
        const updated = prev
          .map((item) => ({
            ...item,
            yPercent: item.yPercent + item.speed,
          }))
          .filter((item) => {
            if (item.yPercent >= 88) {
              reachedBottom = true;
              return false;
            }
            return true;
          });

        if (reachedBottom) {
          sounds.playGentleBoing();
          setStreak(0);
          recordActivityAttempt({
            studentId: activeStudent.id,
            topic: grade === 'pre-primary' ? 'Letter Tracing & Keys' : 'Touch Typing Fluency',
            subject: 'typing',
            gradeLevel: activeStudent.gradeLevel,
            activityType: 'interactive_game',
            totalQuestions: 1,
            correctAnswers: 0,
            score: 0,
            hintsUsed: 0,
            timeSpentSeconds: 5,
          });
        }
        return updated;
      });
    }, 50);

    return () => clearInterval(moveInterval);
  }, [isPlaying, gameOver]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.toUpperCase();
    setInputVal(rawVal);
    setTotalKeystrokes((t) => t + 1);

    // Check if input matches any falling word
    const matchedIdx = activeItems.findIndex((item) => item.word === rawVal);
    if (matchedIdx !== -1) {
      // Match found!
      const matched = activeItems[matchedIdx];
      sounds.playStarChime();
      setCorrectKeystrokes((c) => c + rawVal.length);
      setActiveItems((prev) => prev.filter((_, idx) => idx !== matchedIdx));
      setInputVal('');
      const points = matched.word.length * 10;
      setScore((s) => s + points);
      setStreak((st) => {
        const next = st + 1;
        if (next >= 5) {
          unlockBadge('badge-typing-ninja');
        }
        return next;
      });
      addStars(5);

      recordActivityAttempt({
        studentId: activeStudent.id,
        topic: grade === 'pre-primary' ? 'Letter Tracing & Keys' : 'Touch Typing Fluency',
        subject: 'typing',
        gradeLevel: activeStudent.gradeLevel,
        activityType: 'interactive_game',
        totalQuestions: 1,
        correctAnswers: 1,
        score: 100,
        hintsUsed: 0,
        timeSpentSeconds: 5,
      });
    }
  };

  const restartGame = () => {
    setActiveItems([]);
    setScore(0);
    setStreak(0);
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setInputVal('');
    setGameOver(false);
    setIsPlaying(true);
    inputRef.current?.focus();
  };

  const accuracy = totalKeystrokes > 0 ? Math.round((correctKeystrokes / totalKeystrokes) * 100) : 100;

  // Onscreen touch keys for tablets / mobile
  const quickLetters = ['A', 'B', 'C', 'D', 'E', 'M', 'P', 'S', 'T'];

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Header */}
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
          <div className="flex items-center gap-1.5 text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3 py-1 rounded-xl">
            <Zap className="w-4 h-4" />
            <span>Streak: {streak} 🔥</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-xl">
            <Trophy className="w-4 h-4" />
            <span>Accuracy: {accuracy}%</span>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="my-4 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-fun">
          ⚡ Keyboard Speed & Accuracy Sprint
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Type the falling {grade === 'pre-primary' ? 'letters' : 'words'} before they touch the ground!
        </p>
      </div>

      {/* SKY PLAYING FIELD */}
      <div className="relative w-full h-80 md:h-96 rounded-3xl bg-gradient-to-b from-sky-100 via-indigo-50 to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 border-2 border-slate-200 dark:border-slate-700 overflow-hidden shadow-inner">
        {/* Falling items */}
        {activeItems.map((item) => (
          <div
            key={item.id}
            style={{
              left: `${item.xPercent}%`,
              top: `${item.yPercent}%`,
            }}
            className="absolute -translate-x-1/2 transition-all duration-75"
          >
            <div className="px-3.5 py-1.5 md:px-4 md:py-2 rounded-2xl bg-white dark:bg-slate-800 border-2 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-black text-lg md:text-xl shadow-lg flex items-center gap-1.5 animate-bounce">
              <span>{item.word}</span>
            </div>
          </div>
        ))}

        {/* Bottom ground line */}
        <div className="absolute bottom-0 inset-x-0 h-4 bg-emerald-500/40 border-t-2 border-emerald-500 flex items-center justify-center text-[10px] font-bold text-emerald-800 dark:text-emerald-200">
          Landing Zone
        </div>
      </div>

      {/* INPUT BAR */}
      <div className="mt-6 flex flex-col items-center">
        <div className="w-full max-w-md relative">
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={handleInputChange}
            placeholder={grade === 'pre-primary' ? 'Type the letter here...' : 'Type the word here...'}
            className="w-full text-center text-2xl md:text-3xl font-mono font-black py-3 px-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-indigo-400 dark:border-indigo-500 text-indigo-900 dark:text-indigo-100 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 shadow-sm"
          />
        </div>

        {/* Touch keyboard helper for mobile / pre-primary */}
        {grade === 'pre-primary' && (
          <div className="mt-4 flex flex-wrap justify-center gap-2 max-w-lg">
            {quickLetters.map((char) => (
              <button
                key={char}
                onClick={() => {
                  setInputVal(char);
                  // emulate change
                  const matchedIdx = activeItems.findIndex((i) => i.word === char);
                  if (matchedIdx !== -1) {
                    sounds.playStarChime();
                    setActiveItems((prev) => prev.filter((_, idx) => idx !== matchedIdx));
                    setInputVal('');
                    setScore((s) => s + 10);
                    setStreak((st) => st + 1);
                    addStars(5);
                  }
                }}
                className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-indigo-100 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 font-black text-lg hover:bg-indigo-200 active:scale-95 transition"
              >
                {char}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer info */}
      <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>Target typing speed scales adaptively with your accuracy.</span>
        <button
          onClick={restartGame}
          className="flex items-center gap-1.5 hover:text-slate-800 dark:hover:text-slate-200 transition font-bold"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Restart Sprint</span>
        </button>
      </div>
    </div>
  );
};
