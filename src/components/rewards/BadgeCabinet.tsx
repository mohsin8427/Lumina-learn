import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { Trophy, Sparkles, Lock, CheckCircle2, ArrowLeft, Volume2 } from 'lucide-react';

interface BadgeCabinetProps {
  onBack?: () => void;
}

export const BadgeCabinet: React.FC<BadgeCabinetProps> = ({ onBack }) => {
  const { activeStudent, badges, readAloud } = useApp();
  const [filter, setFilter] = useState<string>('all');

  const unlockedCount = badges.filter((b) => activeStudent.badges.includes(b.id)).length;

  const filteredBadges = badges.filter((b) => {
    if (filter === 'all') return true;
    return b.category === filter;
  });

  const handleBadgeClick = (badge: typeof badges[0], isUnlocked: boolean) => {
    if (isUnlocked) {
      sounds.playStarChime();
      readAloud(`Badge ${badge.title}: ${badge.description}`);
    } else {
      sounds.playGentleBoing();
      readAloud(`Locked Badge ${badge.title}: ${badge.description}`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 gap-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-fun flex items-center gap-2">
              <Trophy className="w-7 h-7 text-amber-500" />
              <span>Achievement Badge Cabinet</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Collected: {unlockedCount} of {badges.length} Medals · Total Points: {activeStudent.stars}
            </p>
          </div>
        </div>

        {/* Filter segments */}
        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
          {['all', 'english', 'math', 'science', 'coding', 'typing'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sounds.playPop();
                setFilter(cat);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition ${
                filter === cat
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
        {filteredBadges.map((badge) => {
          const isUnlocked = activeStudent.badges.includes(badge.id);

          return (
            <div
              key={badge.id}
              onClick={() => handleBadgeClick(badge, isUnlocked)}
              className={`p-5 rounded-3xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                isUnlocked
                  ? 'bg-gradient-to-b from-white to-amber-50/40 dark:from-slate-800 dark:to-slate-900 border-amber-300 dark:border-amber-700 shadow-sm hover:scale-105'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-80'
              }`}
            >
              {/* Unlocked tag or lock badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl p-2 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                  {badge.icon}
                </span>
                {isUnlocked ? (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Earned
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-lg">
                    <Lock className="w-3 h-3" />
                    Locked
                  </span>
                )}
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white font-fun">
                  {badge.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {badge.description}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-amber-600 dark:text-amber-400">
                <span>+{badge.points} XP Stars</span>
                <span className="text-[10px] uppercase text-slate-400">{badge.category}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
