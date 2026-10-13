import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DailyQuest } from '../../types';
import { sounds } from '../../utils/audio';
import { Sparkles, Trophy, CheckCircle2, Gift, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DailyQuestBoardProps {
  onBack?: () => void;
}

const INITIAL_QUESTS: DailyQuest[] = [
  {
    id: 'quest-read',
    title: 'Story Explorer',
    description: 'Complete 1 oral reading fluency passage with 100% comprehension.',
    xpReward: 35,
    progress: 1,
    goal: 1,
    completed: true,
    category: 'english',
  },
  {
    id: 'quest-typing',
    title: 'Speed Keyboard Sprint',
    description: 'Type at least 15 words or letters accurately in the typing arcade.',
    xpReward: 30,
    progress: 15,
    goal: 15,
    completed: true,
    category: 'typing',
  },
  {
    id: 'quest-science',
    title: 'Lab Equilibrium',
    description: 'Balance photosynthesis or connect an electric circuit.',
    xpReward: 40,
    progress: 1,
    goal: 1,
    completed: true,
    category: 'science',
  },
];

export const DailyQuestBoard: React.FC<DailyQuestBoardProps> = ({ onBack }) => {
  const { addStars, unlockBadge, readAloud } = useApp();
  const [quests, setQuests] = useState<DailyQuest[]>(INITIAL_QUESTS);
  const [chestOpened, setChestOpened] = useState(false);

  const completedCount = quests.filter((q) => q.completed).length;
  const allCompleted = completedCount === quests.length;

  const handleOpenChest = () => {
    if (chestOpened || !allCompleted) return;
    sounds.playCelebration();
    setChestOpened(true);
    addStars(100);
    unlockBadge('badge-streak-fire');
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 },
    });
    readAloud('Hooray! You opened the Mystery Star Chest and received 100 bonus stars!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-fun flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-500" />
              <span>Daily Adventure Quest Board</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Complete today's 3 quests to unlock the Mystery Star Chest!
            </p>
          </div>
        </div>

        <span className="px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300 font-bold text-xs border border-amber-200 dark:border-amber-800">
          Quests Completed: {completedCount} / {quests.length}
        </span>
      </div>

      {/* Quests List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quests.map((q) => (
          <div
            key={q.id}
            className={`p-5 rounded-3xl border-2 flex flex-col justify-between transition ${
              q.completed
                ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase font-black text-indigo-600 dark:text-indigo-400">
                  {q.category}
                </span>
                {q.completed ? (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Done
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400 font-bold">
                    {q.progress}/{q.goal}
                  </span>
                )}
              </div>

              <h4 className="text-base font-bold text-slate-900 dark:text-white font-fun">
                {q.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {q.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-amber-500">
              <span>+{q.xpReward} Stars</span>
              <span className="text-slate-400 text-[10px]">Daily Reward</span>
            </div>
          </div>
        ))}
      </div>

      {/* MYSTERY STAR CHEST */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-200 via-rose-200 to-indigo-200 dark:from-slate-900 dark:via-amber-950/40 dark:to-slate-900 border-2 border-amber-300 dark:border-amber-700 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div
            onClick={handleOpenChest}
            className={`text-6xl md:text-7xl transition-transform select-none cursor-pointer ${
              chestOpened ? 'scale-110' : 'animate-bounce hover:scale-110'
            }`}
          >
            {chestOpened ? '✨🎁✨' : '🔒🎁'}
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white font-fun">
              {chestOpened ? 'Mystery Chest Unlocked!' : 'Super Mystery Star Chest'}
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold mt-1">
              {chestOpened
                ? 'You collected 100 XP Stars + the 7-Day Streak Badge!'
                : allCompleted
                ? 'All 3 quests complete! Tap to unlock your golden chest reward!'
                : 'Complete all 3 quests above to open this treasure chest.'}
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenChest}
          disabled={!allCompleted || chestOpened}
          className={`px-6 py-3 rounded-2xl font-bold text-sm shadow-md transition ${
            chestOpened
              ? 'bg-emerald-600 text-white cursor-default'
              : allCompleted
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white cursor-pointer active:scale-95'
              : 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
          }`}
        >
          {chestOpened ? 'Reward Claimed' : 'Open Treasure Chest'}
        </button>
      </div>
    </div>
  );
};
