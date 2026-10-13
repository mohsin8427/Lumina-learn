import React from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { Volume2, Award, Sparkles, Star, Heart, CheckCircle2 } from 'lucide-react';

const PHONICS_CARDS = [
  { letter: 'A', name: 'Apple', emoji: '🍎', sound: 'A says ah for Apple!' },
  { letter: 'B', name: 'Bear', emoji: '🐻', sound: 'B says buh for Bear!' },
  { letter: 'C', name: 'Cat', emoji: '🐱', sound: 'C says kuh for Cat!' },
  { letter: 'D', name: 'Duck', emoji: '🦆', sound: 'D says duh for Duck!' },
  { letter: 'E', name: 'Elephant', emoji: '🐘', sound: 'E says eh for Elephant!' },
  { letter: 'F', name: 'Fish', emoji: '🐟', sound: 'F says fff for Fish!' },
];

const SHAPES = [
  { name: 'Star', symbol: '⭐', color: 'text-amber-500', phrase: 'Shiny golden star!' },
  { name: 'Heart', symbol: '❤️', color: 'text-rose-500', phrase: 'Warm red heart!' },
  { name: 'Circle', symbol: '🟠', color: 'text-orange-500', phrase: 'Round happy circle!' },
  { name: 'Diamond', symbol: '💎', color: 'text-sky-500', phrase: 'Sparkling blue diamond!' },
];

export const KindergartenHub: React.FC = () => {
  const { activeStudent, startInteractiveGame, readAloud, addStars, awardCertificate, setCurrentView } = useApp();

  const handleCardTap = (sound: string) => {
    sounds.playPop();
    readAloud(sound);
    addStars(5);
  };

  const handleClaimDiploma = () => {
    awardCertificate({
      studentName: activeStudent.name,
      courseTitle: 'Kindergarten Star Explorer in Phonics, Shapes & Numbers',
      gradeLevel: 'pre-primary',
      issuedDate: new Date().toISOString().split('T')[0],
      instructorName: 'Ms. Emily Vance (Kindergarten Director)',
      sealColor: '#F59E0B',
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Friendly Non-Reader Welcome Banner */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-amber-200 via-rose-200 to-sky-200 dark:from-slate-900 dark:via-amber-950/40 dark:to-slate-900 border-2 border-amber-300 dark:border-amber-700 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="text-6xl md:text-7xl animate-bounce select-none">
            {activeStudent.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white font-fun">
                Hello, {activeStudent.name}!
              </h2>
              <button
                onClick={() =>
                  readAloud(
                    `Welcome back ${activeStudent.name}! Tap any picture to hear the sound, or choose a fun game below!`
                  )
                }
                title="Hear Welcome"
                className="p-2 rounded-2xl bg-amber-300/80 hover:bg-amber-400 text-amber-900 transition"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <p className="text-slate-700 dark:text-slate-300 font-bold text-base md:text-lg mt-1">
              Kindergarten Fun Playground · Tap, Listen & Play!
            </p>
          </div>
        </div>

        {/* Big Certificate Button */}
        <button
          onClick={handleClaimDiploma}
          className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-black text-lg shadow-lg flex items-center gap-2 transform active:scale-95 transition cursor-pointer"
        >
          <Award className="w-6 h-6" />
          <span>View My Star Diploma 📜</span>
        </button>
      </div>

      {/* BIG PICTURE GAME LAUNCHERS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl md:text-2xl font-black text-slate-800 dark:text-slate-100 font-fun flex items-center gap-2">
            <span>🎮 Fun Learning Quests</span>
          </h3>
          <span className="text-xs font-bold text-slate-500">Tap to start</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => startInteractiveGame('math', 'bubble-count')}
            className="p-5 rounded-3xl bg-gradient-to-b from-sky-100 to-sky-200 dark:from-sky-950/60 dark:to-slate-800 border-2 border-sky-300 dark:border-sky-800 flex flex-col items-center text-center shadow-sm hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="text-5xl mb-2">⭐</span>
            <span className="text-xl font-black text-sky-900 dark:text-sky-200 font-fun">Count Stars</span>
            <span className="text-xs font-bold text-sky-700 dark:text-sky-400 mt-1">Pop 1, 2, 3!</span>
          </button>

          <button
            onClick={() => startInteractiveGame('english', 'read-along')}
            className="p-5 rounded-3xl bg-gradient-to-b from-rose-100 to-rose-200 dark:from-rose-950/60 dark:to-slate-800 border-2 border-rose-300 dark:border-rose-800 flex flex-col items-center text-center shadow-sm hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="text-5xl mb-2">📖</span>
            <span className="text-xl font-black text-rose-900 dark:text-rose-200 font-fun">Story Time</span>
            <span className="text-xs font-bold text-rose-700 dark:text-rose-400 mt-1">Listen & Learn</span>
          </button>

          <button
            onClick={() => startInteractiveGame('typing', 'letter-pop')}
            className="p-5 rounded-3xl bg-gradient-to-b from-amber-100 to-amber-200 dark:from-amber-950/60 dark:to-slate-800 border-2 border-amber-300 dark:border-amber-800 flex flex-col items-center text-center shadow-sm hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="text-5xl mb-2">🔤</span>
            <span className="text-xl font-black text-amber-900 dark:text-amber-200 font-fun">Letter Tap</span>
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 mt-1">Match Letters</span>
          </button>

          <button
            onClick={() => startInteractiveGame('coding', 'bot-maze')}
            className="p-5 rounded-3xl bg-gradient-to-b from-purple-100 to-purple-200 dark:from-purple-950/60 dark:to-slate-800 border-2 border-purple-300 dark:border-purple-800 flex flex-col items-center text-center shadow-sm hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="text-5xl mb-2">🤖</span>
            <span className="text-xl font-black text-purple-900 dark:text-purple-200 font-fun">Robo Step</span>
            <span className="text-xs font-bold text-purple-700 dark:text-purple-400 mt-1">Find the Gem!</span>
          </button>

          <button
            onClick={() => {
              sounds.playPop();
              setCurrentView('tracing');
            }}
            className="p-5 rounded-3xl bg-gradient-to-b from-emerald-100 to-emerald-200 dark:from-emerald-950/60 dark:to-slate-800 border-2 border-emerald-300 dark:border-emerald-800 flex flex-col items-center text-center shadow-sm hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="text-5xl mb-2">✍️</span>
            <span className="text-xl font-black text-emerald-900 dark:text-emerald-200 font-fun">Trace Letters</span>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1">Magic Finger Ink</span>
          </button>

          <button
            onClick={() => {
              sounds.playPop();
              setCurrentView('pet-room');
            }}
            className="p-5 rounded-3xl bg-gradient-to-b from-pink-100 to-pink-200 dark:from-pink-950/60 dark:to-slate-800 border-2 border-pink-300 dark:border-pink-800 flex flex-col items-center text-center shadow-sm hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="text-5xl mb-2">🐾</span>
            <span className="text-xl font-black text-pink-900 dark:text-pink-200 font-fun">My Mascot Pet</span>
            <span className="text-xs font-bold text-pink-700 dark:text-pink-400 mt-1">Feed & Cuddle</span>
          </button>

          <button
            onClick={() => {
              sounds.playPop();
              setCurrentView('rhymes');
            }}
            className="p-5 rounded-3xl bg-gradient-to-b from-purple-100 to-indigo-200 dark:from-purple-950/60 dark:to-slate-800 border-2 border-purple-300 dark:border-purple-800 flex flex-col items-center text-center shadow-sm hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span className="text-5xl mb-2">🎵</span>
            <span className="text-xl font-black text-purple-900 dark:text-purple-200 font-fun">Sing Rhymes</span>
            <span className="text-xs font-bold text-purple-700 dark:text-purple-400 mt-1">Twinkle & Bus</span>
          </button>
        </div>
      </div>

      {/* PHONICS ANIMAL SAFARI SOUNDBOARD */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 font-fun">
              🦁 Phonics Safari (Tap Any Letter!)
            </h3>
            <button
              onClick={() => readAloud('Tap any animal letter card to hear what letter sound it makes!')}
              className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">+5 Stars per tap</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {PHONICS_CARDS.map((card) => (
            <button
              key={card.letter}
              onClick={() => handleCardTap(card.sound)}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 hover:border-amber-400 flex flex-col items-center text-center transition-all hover:scale-105 active:scale-95 shadow-sm"
            >
              <span className="text-4xl mb-1">{card.emoji}</span>
              <span className="text-2xl font-black text-amber-600 dark:text-amber-400 font-fun">
                {card.letter}
              </span>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {card.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* SHAPE SAFARI */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 font-fun">
            ✨ Shape Safari Explorer
          </h3>
          <span className="text-xs font-bold text-slate-500">Tap to hear shape names</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SHAPES.map((shape) => (
            <button
              key={shape.name}
              onClick={() => handleCardTap(shape.phrase)}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-400 flex flex-col items-center transition-all hover:scale-105 active:scale-95"
            >
              <span className="text-5xl mb-2">{shape.symbol}</span>
              <span className="text-lg font-black text-slate-800 dark:text-slate-200 font-fun">
                {shape.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
