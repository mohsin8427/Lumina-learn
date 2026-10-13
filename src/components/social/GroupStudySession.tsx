import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { INITIAL_PEERS } from '../../utils/storage';
import { sounds } from '../../utils/audio';
import { Users, Sparkles, MessageCircle, Send, Award, Heart, Rocket, Lightbulb } from 'lucide-react';

interface GroupStudySessionProps {
  onBack?: () => void;
}

export const GroupStudySession: React.FC<GroupStudySessionProps> = ({ onBack }) => {
  const { activeStudent, addStars, readAloud } = useApp();

  const [peers, setPeers] = useState(INITIAL_PEERS);
  const [teamStarPool, setTeamStarPool] = useState(120);
  const [reactions, setReactions] = useState<{ id: string; emoji: string; from: string }[]>([]);
  const [cannedMsg, setCannedMsg] = useState('');
  const [chatLog, setChatLog] = useState([
    { id: '1', from: 'Zoe K.', text: 'Great job on the fractions challenge earlier!', avatar: '🐱' },
    { id: '2', from: 'Liam T.', text: 'Let’s reach 150 team stars together today! 🚀', avatar: '🐼' },
  ]);

  // Collaborative challenge question
  const [quizAnswered, setQuizAnswered] = useState(false);
  const quiz = {
    question: 'Team Sprint Question: What is the process plants use to convert sunlight into energy?',
    options: ['Photosynthesis', 'Respiration', 'Evaporation'],
    answer: 0,
  };

  const handleSendReaction = (emoji: string) => {
    sounds.playPop();
    const newReaction = {
      id: `${Date.now()}`,
      emoji,
      from: activeStudent.name.split(' ')[0],
    };
    setReactions((prev) => [newReaction, ...prev.slice(0, 5)]);
  };

  const handleSendCanned = (phrase: string) => {
    sounds.playPop();
    const newEntry = {
      id: `${Date.now()}`,
      from: activeStudent.name,
      text: phrase,
      avatar: activeStudent.avatar,
    };
    setChatLog((prev) => [...prev, newEntry]);
  };

  const handleAnswerQuiz = (idx: number) => {
    if (quizAnswered) return;
    setQuizAnswered(true);

    if (idx === quiz.answer) {
      sounds.playCelebration();
      setTeamStarPool((s) => s + 30);
      addStars(20);
      handleSendReaction('🎉');
    } else {
      sounds.playGentleBoing();
    }
  };

  const safePhrases = [
    'Great job everyone! 🌟',
    'I loved that science experiment! 🌱',
    'Ready for the next quest! 🚀',
    'Thank you team! ❤️',
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400">
              <Users className="w-5 h-5" />
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-fun">
              Live Peer Study Room & Collaborative Quests
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Safe, moderated group learning environment with shared team goals.
          </p>
        </div>

        {/* Team Stars Pool */}
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 font-bold text-sm">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <span>Team Star Pool: {teamStarPool} Stars</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ACTIVE PEERS LIST */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white font-fun flex items-center justify-between">
            <span>Online Study Buddies</span>
            <span className="text-xs text-emerald-500 font-bold">● 3 Active</span>
          </h3>

          <div className="space-y-3">
            {peers.map((peer) => (
              <div
                key={peer.id}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{peer.avatar}</span>
                  <div>
                    <div className="font-bold text-xs text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <span>{peer.name}</span>
                      {peer.online && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
                    </div>
                    <div className="text-[10px] text-slate-400">Streak: {peer.currentStreak} Days</div>
                  </div>
                </div>
                <span className="text-xs font-bold text-amber-500">⭐ {peer.sharedStars}</span>
              </div>
            ))}
          </div>

          {/* Quick Reaction Emojis */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs font-bold text-slate-500 mb-2">Send Cheerful Reaction:</div>
            <div className="flex justify-between gap-1">
              {['🎉', '💡', '🚀', '⭐', '👏'].map((em) => (
                <button
                  key={em}
                  onClick={() => handleSendReaction(em)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:scale-110 active:scale-95 transition text-lg"
                >
                  {em}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* TEAM COLLABORATIVE SPRINT */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-fun flex items-center gap-2">
                <Rocket className="w-5 h-5 text-indigo-500" />
                <span>Today's Shared Science Milestone</span>
              </h3>
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                +30 Stars to Team Pool
              </span>
            </div>

            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {quiz.question}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {quiz.options.map((opt, idx) => {
                const isCorrect = idx === quiz.answer;
                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswerQuiz(idx)}
                    disabled={quizAnswered}
                    className={`p-3.5 rounded-2xl font-bold text-xs transition border-2 ${
                      quizAnswered
                        ? isCorrect
                          ? 'bg-emerald-500 text-white border-emerald-600'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-transparent'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {quizAnswered && (
              <p className="text-xs font-bold text-emerald-600 text-center animate-fadeIn">
                🎉 Correct! Photosynthesis converts sunlight into chemical energy. +30 stars contributed to your team!
              </p>
            )}
          </div>

          {/* SAFE MODERATED CHAT LOG */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-fun flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-sky-500" />
              <span>Safe Moderated Study Chat</span>
            </h3>

            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {chatLog.map((c) => (
                <div
                  key={c.id}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs flex items-start gap-2.5"
                >
                  <span className="text-lg">{c.avatar}</span>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-[11px]">{c.from}</div>
                    <div className="text-slate-600 dark:text-slate-300">{c.text}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Canned Child Friendly Phrases */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              {safePhrases.map((phrase) => (
                <button
                  key={phrase}
                  onClick={() => handleSendCanned(phrase)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 font-bold text-xs transition"
                >
                  {phrase}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
