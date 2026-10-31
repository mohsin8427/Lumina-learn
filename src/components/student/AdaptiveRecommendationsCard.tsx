import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Subject, ActivityRecommendation, TopicMasteryRecord } from '../../types';
import { sounds } from '../../utils/audio';
import {
  Sparkles,
  ChevronRight,
  Compass,
  Lock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  Zap,
  RotateCcw,
  BookOpen,
} from 'lucide-react';

interface AdaptiveRecommendationsCardProps {
  subjectFilter?: Subject;
}

export const AdaptiveRecommendationsCard: React.FC<AdaptiveRecommendationsCardProps> = ({
  subjectFilter,
}) => {
  const {
    activeStudent,
    getRecommendations,
    getTopicMasteries,
    startInteractiveGame,
    readAloud,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'recommendations' | 'mastery'>('recommendations');

  const recommendations = getRecommendations(subjectFilter);
  const topicMasteries = getTopicMasteries();
  const filteredTopics = subjectFilter
    ? topicMasteries.filter((tm) => tm.subject === subjectFilter)
    : topicMasteries;

  const topReadyRec = recommendations.find((r) => r.isReady) || recommendations[0];

  const handleStart = (rec: ActivityRecommendation) => {
    if (!rec.isReady) {
      sounds.playGentleBoing();
      readAloud(rec.reason);
      return;
    }
    sounds.playStarChime();
    startInteractiveGame(rec.subject, rec.gameId);
  };

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'champion':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-300';
      case 'adventurer':
        return 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300 border-sky-300';
      case 'explorer':
      default:
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300';
    }
  };

  const getMasteryLevelBadge = (level: string) => {
    switch (level) {
      case 'mastered':
        return { label: 'Mastered', color: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' };
      case 'proficient':
        return { label: 'Proficient', color: 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border-sky-500/30' };
      case 'developing':
        return { label: 'Developing', color: 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30' };
      case 'novice':
        return { label: 'Novice', color: 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/30' };
      case 'insufficient_data':
      default:
        return { label: 'Need 2+ Attempts', color: 'bg-slate-500/20 text-slate-600 dark:text-slate-400 border-slate-500/30' };
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-indigo-200/80 dark:border-indigo-900/60 shadow-sm space-y-5 animate-fadeIn">
      {/* Header and Toggle Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white text-xl shadow-xs">
            🎯
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-fun flex items-center gap-2">
              <span>Adaptive Learning Path</span>
              <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                Rule-Based Engine
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Personalized for {activeStudent.name} based on recorded accuracy and prerequisites.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl self-start sm:self-auto">
          <button
            onClick={() => {
              sounds.playPop();
              setActiveTab('recommendations');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer ${
              activeTab === 'recommendations'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Recommended Next
          </button>
          <button
            onClick={() => {
              sounds.playPop();
              setActiveTab('mastery');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer ${
              activeTab === 'mastery'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Topic Mastery Map
          </button>
        </div>
      </div>

      {/* TAB 1: RECOMMENDATIONS */}
      {activeTab === 'recommendations' && (
        <div className="space-y-4">
          {topReadyRec ? (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-800/90 dark:via-indigo-950/40 dark:to-slate-800/90 border border-indigo-200 dark:border-indigo-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-600 text-white font-mono">
                    {topReadyRec.type === 'reinforcement'
                      ? '🔄 Reinforce'
                      : topReadyRec.type === 'challenge'
                      ? '⚡ Challenge Quest'
                      : '⭐ Next Step'}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDifficultyBadge(topReadyRec.difficulty)} capitalize`}>
                    {topReadyRec.difficulty} Level
                  </span>
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    {topReadyRec.subject}
                  </span>
                </div>

                <div className="text-base font-extrabold text-slate-900 dark:text-white font-fun">
                  {topReadyRec.topicTitle}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {topReadyRec.reason}
                </p>

                <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Current Mastery: {topReadyRec.currentMasteryScore}%</span>
                </div>
              </div>

              <button
                onClick={() => handleStart(topReadyRec)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs transition flex items-center gap-2 shadow-md cursor-pointer shrink-0"
              >
                <span>Launch Lesson</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="p-4 text-center text-xs text-slate-500">
              No recommendations available for this filter.
            </div>
          )}

          {/* Additional queued recommendations */}
          {recommendations.length > 1 && (
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Upcoming in Curriculum Sequence:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {recommendations.slice(1, 5).map((rec) => (
                  <div
                    key={rec.topicId}
                    className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                      rec.isReady
                        ? 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-indigo-400 cursor-pointer'
                        : 'bg-slate-100/60 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 opacity-60'
                    }`}
                    onClick={() => rec.isReady && handleStart(rec)}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                        <span className="capitalize">{rec.subject}</span>
                        <span>·</span>
                        <span className="capitalize">{rec.difficulty}</span>
                      </div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {rec.topicTitle}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                        {rec.reason}
                      </div>
                    </div>

                    <div className="shrink-0 ml-2">
                      {rec.isReady ? (
                        <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center text-xs">
                          ▶
                        </span>
                      ) : (
                        <Lock className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DETERMINISTIC TOPIC MASTERY MAP */}
      {activeTab === 'mastery' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Deterministic topic accuracy from recorded student activity:</span>
            <span className="text-[11px] font-mono text-slate-400">
              Min. 2 attempts required for mastery classification
            </span>
          </div>

          <div className="space-y-2.5">
            {filteredTopics.map((tm) => {
              const badge = getMasteryLevelBadge(tm.masteryLevel);

              return (
                <div
                  key={tm.topic}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          {tm.topic}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-slate-400">
                          ({tm.subject})
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.color}`}>
                          {badge.label}
                        </span>
                        <span className="text-xs font-black text-slate-700 dark:text-slate-200">
                          {tm.masteryScore}%
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        style={{ width: `${tm.masteryScore}%` }}
                        className={`h-full rounded-full transition-all duration-300 ${
                          tm.masteryScore >= 85
                            ? 'bg-emerald-500'
                            : tm.masteryScore >= 70
                            ? 'bg-sky-500'
                            : tm.masteryScore >= 50
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                        }`}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 pt-0.5">
                      <span>
                        Attempts: <strong>{tm.attemptsCount}</strong> · Recent Acc: <strong>{tm.recentAccuracy}%</strong> · Hints: <strong>{tm.hintsUsedTotal}</strong>
                      </span>
                      <span>
                        {tm.isDemoData ? (
                          <span className="text-indigo-500 dark:text-indigo-400 font-semibold">
                            ℹ️ Demo Benchmark
                          </span>
                        ) : (
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            ✓ Verified Live Activity
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
