import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import {
  Volume2,
  Award,
  Sparkles,
  Star,
  Heart,
  CheckCircle2,
  Play,
  RotateCcw,
  Music,
  Compass,
  Trophy,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PhonicsCard {
  letter: string;
  name: string;
  emoji: string;
  sound: string;
  color: string;
  borderCol: string;
  bgGrad: string;
}

const PHONICS_CARDS: PhonicsCard[] = [
  { letter: 'A', name: 'Alligator', emoji: '🐊', sound: 'A says ah for Alligator! Chomp chomp!', color: 'text-emerald-600', borderCol: 'border-emerald-500', bgGrad: 'from-emerald-100 to-teal-100 dark:from-emerald-950/60 dark:to-teal-950/60' },
  { letter: 'B', name: 'Bear', emoji: '🐻', sound: 'B says buh for Big Bear! Grrr!', color: 'text-amber-700', borderCol: 'border-amber-600', bgGrad: 'from-amber-100 to-orange-100 dark:from-amber-950/60 dark:to-orange-950/60' },
  { letter: 'C', name: 'Cat', emoji: '🐱', sound: 'C says kuh for Cute Cat! Meow meow!', color: 'text-purple-600', borderCol: 'border-purple-500', bgGrad: 'from-purple-100 to-pink-100 dark:from-purple-950/60 dark:to-pink-950/60' },
  { letter: 'D', name: 'Duck', emoji: '🦆', sound: 'D says duh for Dancing Duck! Quack quack!', color: 'text-yellow-600', borderCol: 'border-yellow-500', bgGrad: 'from-yellow-100 to-amber-100 dark:from-yellow-950/60 dark:to-amber-950/60' },
  { letter: 'E', name: 'Elephant', emoji: '🐘', sound: 'E says eh for Elephant! Pawoo!', color: 'text-sky-600', borderCol: 'border-sky-500', bgGrad: 'from-sky-100 to-blue-100 dark:from-sky-950/60 dark:to-blue-950/60' },
  { letter: 'F', name: 'Frog', emoji: '🐸', sound: 'F says fff for Frog! Ribbit ribbit hop!', color: 'text-green-600', borderCol: 'border-green-500', bgGrad: 'from-green-100 to-lime-100 dark:from-green-950/60 dark:to-lime-950/60' },
  { letter: 'G', name: 'Giraffe', emoji: '🦒', sound: 'G says guh for Giraffe! Munching tall leaves!', color: 'text-orange-600', borderCol: 'border-orange-500', bgGrad: 'from-orange-100 to-amber-100 dark:from-orange-950/60 dark:to-amber-950/60' },
  { letter: 'H', name: 'Happy Lion', emoji: '🦁', sound: 'H says hah for Happy Lion! Rawr with a smile!', color: 'text-rose-600', borderCol: 'border-rose-500', bgGrad: 'from-rose-100 to-pink-100 dark:from-rose-950/60 dark:to-pink-950/60' },
];

const SHAPE_PALETTE = [
  { id: 'star', name: 'Star', symbol: '⭐', color: 'bg-amber-400', border: 'border-amber-600', phrase: 'Shiny yellow star in the sky!' },
  { id: 'heart', name: 'Heart', symbol: '💖', color: 'bg-rose-400', border: 'border-rose-600', phrase: 'Loving pink heart!' },
  { id: 'circle', name: 'Circle', symbol: '🔵', color: 'bg-sky-400', border: 'border-sky-600', phrase: 'Smooth round blue circle!' },
  { id: 'square', name: 'Square', symbol: '🟩', color: 'bg-emerald-400', border: 'border-emerald-600', phrase: 'Four equal sides square!' },
  { id: 'diamond', name: 'Diamond', symbol: '💎', color: 'bg-cyan-400', border: 'border-cyan-600', phrase: 'Sparkling treasure diamond!' },
  { id: 'flower', name: 'Flower', symbol: '🌸', color: 'bg-pink-400', border: 'border-pink-600', phrase: 'Sweet blooming garden flower!' },
];

export const KindergartenHub: React.FC = () => {
  const {
    activeStudent,
    startInteractiveGame,
    readAloud,
    addStars,
    awardCertificate,
    setCurrentView,
  } = useApp();

  const [tappedShapes, setTappedShapes] = useState<string[]>([]);
  const [mascotBubbleText, setMascotBubbleText] = useState(
    `Hi ${activeStudent.name.split(' ')[0]}! Tap any island to start an adventure!`
  );

  const handleMascotTap = () => {
    sounds.playStarChime();
    const phrases = [
      `Rawr! You're a brilliant little star, ${activeStudent.name}!`,
      `Let's count numbers, trace glowing letters, and sing nursery rhymes!`,
      `You have ${activeStudent.stars} stars in your treasure jar! Super work!`,
      `Tap any animal card below to hear what funny sound it makes!`,
    ];
    const picked = phrases[Math.floor(Math.random() * phrases.length)];
    setMascotBubbleText(picked);
    readAloud(picked);
  };

  const handleCardTap = (card: PhonicsCard) => {
    sounds.playPop();
    setMascotBubbleText(card.sound);
    readAloud(card.sound);
    addStars(5);
  };

  const handleShapeTap = (shape: typeof SHAPE_PALETTE[0]) => {
    sounds.playPop();
    readAloud(shape.phrase);
    if (!tappedShapes.includes(shape.id)) {
      setTappedShapes((prev) => [...prev, shape.id]);
      addStars(10);
      if (tappedShapes.length + 1 === SHAPE_PALETTE.length) {
        sounds.playCelebration();
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 },
        });
        readAloud("Hooray! You found all the magical shapes! Super job!");
      }
    }
  };

  const handleClaimDiploma = () => {
    sounds.playCelebration();
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.5 },
    });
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
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* 1. PLAYFUL MASCOT HERO & STAR TREASURE JAR */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-[40px] bg-gradient-to-r from-[#FFD166] via-[#FFB703] to-[#FB8500] text-slate-900 shadow-[0_16px_36px_-10px_rgba(251,133,0,0.45)] border-4 border-amber-200 dark:border-amber-600">
        {/* Floating background bubbles */}
        <div className="absolute top-2 right-12 w-28 h-28 bg-white/20 rounded-full blur-xl pointer-events-none animate-pulse" />
        <div className="absolute -bottom-6 left-1/3 w-36 h-36 bg-amber-400/30 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
          {/* Left: Mascot & Speech Balloon */}
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            {/* Interactive Mascot Avatar */}
            <div
              onClick={handleMascotTap}
              className="relative cursor-pointer group select-none shrink-0"
              title="Tap me to hear a cheerful message!"
            >
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[36px] bg-white shadow-xl flex items-center justify-center text-7xl transform group-hover:scale-110 group-active:scale-95 transition-transform border-4 border-amber-400 ring-8 ring-white/40">
                <span className="animate-soft-bounce">🦁</span>
              </div>
              <span className="absolute -bottom-2 bg-purple-600 text-white text-[11px] font-black uppercase px-3 py-1 rounded-full shadow-md border-2 border-white">
                Tap Me!
              </span>
            </div>

            {/* Speech Bubble */}
            <div className="max-w-md">
              <div className="relative bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-[28px] shadow-lg border-3 border-amber-300 dark:border-amber-700">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                    <span>🌟</span>
                    <span>Kindergarten Adventure</span>
                  </span>
                  <button
                    onClick={() => readAloud(mascotBubbleText)}
                    className="p-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 dark:bg-slate-800 text-amber-800 dark:text-amber-300 transition"
                    title="Read speech"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-base sm:text-lg font-black text-slate-800 dark:text-white font-fun leading-snug">
                  {mascotBubbleText}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Star Treasure Jar & Star Diploma Button */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Visual Star Jar */}
            <div
              onClick={() => {
                sounds.playStarChime();
                readAloud(`You have ${activeStudent.stars} shiny gold stars in your treasure jar! Keep playing to collect more!`);
              }}
              className="flex items-center gap-3 px-5 py-3.5 rounded-[28px] bg-white/95 dark:bg-slate-900/90 backdrop-blur-md shadow-lg border-3 border-amber-300 dark:border-slate-700 cursor-pointer hover:scale-105 active:scale-95 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-3xl shadow-inner animate-pulse">
                🏺
              </div>
              <div>
                <div className="text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Treasure Jar
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white font-fun flex items-center gap-1">
                  <span>{activeStudent.stars}</span>
                  <span className="text-amber-500">⭐</span>
                </div>
              </div>
            </div>

            {/* Official Diploma Button */}
            <button
              onClick={handleClaimDiploma}
              className="px-6 py-4 rounded-[28px] bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black text-sm shadow-xl flex items-center gap-2.5 border-b-[6px] border-purple-900 active:border-b-0 active:translate-y-1.5 transition-all cursor-pointer"
            >
              <Award className="w-5 h-5 text-amber-300" />
              <span>My Star Diploma 📜</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. 🗺️ THE KINDERGARTEN ADVENTURE QUEST PATH (Game-World Islands) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🗺️</span>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white font-fun">
              Learning Adventure Quest Path
            </h3>
          </div>
          <span className="text-xs font-black uppercase tracking-wider text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-3 py-1 rounded-full border border-purple-200 dark:border-purple-800">
            Tap an island to play!
          </span>
        </div>

        {/* 6 Chunky 3D Game Island Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {/* Island 1: Number Kingdom */}
          <button
            onClick={() => startInteractiveGame('math', 'bubble-count')}
            className="group p-5 rounded-[32px] bg-gradient-to-b from-[#70D6FF] to-[#38B6FF] text-white flex flex-col items-center text-center shadow-lg hover:scale-105 active:scale-95 transition-all border-b-[6px] border-[#0096C7] active:border-b-0 active:translate-y-1.5 cursor-pointer relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center text-4xl shadow-inner mb-2 group-hover:scale-110 transition-transform">
              🔢
            </div>
            <span className="text-base font-black font-fun drop-shadow-sm">Number Castle</span>
            <span className="text-[11px] font-bold opacity-90 mt-0.5">Pop 1, 2, 3 Bubbles!</span>
            <div className="mt-2 bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] font-black">
              +15 Stars ⭐
            </div>
          </button>

          {/* Island 2: Story Time */}
          <button
            onClick={() => startInteractiveGame('english', 'read-along')}
            className="group p-5 rounded-[32px] bg-gradient-to-b from-[#FF70A6] to-[#E05780] text-white flex flex-col items-center text-center shadow-lg hover:scale-105 active:scale-95 transition-all border-b-[6px] border-[#C43867] active:border-b-0 active:translate-y-1.5 cursor-pointer relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center text-4xl shadow-inner mb-2 group-hover:scale-110 transition-transform">
              📖
            </div>
            <span className="text-base font-black font-fun drop-shadow-sm">Story Tree</span>
            <span className="text-[11px] font-bold opacity-90 mt-0.5">Listen & Sing Along!</span>
            <div className="mt-2 bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] font-black">
              +15 Stars ⭐
            </div>
          </button>

          {/* Island 3: Magic Finger Tracing */}
          <button
            onClick={() => {
              sounds.playPop();
              setCurrentView('tracing');
            }}
            className="group p-5 rounded-[32px] bg-gradient-to-b from-[#06D6A0] to-[#049A70] text-white flex flex-col items-center text-center shadow-lg hover:scale-105 active:scale-95 transition-all border-b-[6px] border-[#026C4E] active:border-b-0 active:translate-y-1.5 cursor-pointer relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center text-4xl shadow-inner mb-2 group-hover:scale-110 transition-transform">
              ✍️
            </div>
            <span className="text-base font-black font-fun drop-shadow-sm">Tracing Beach</span>
            <span className="text-[11px] font-bold opacity-90 mt-0.5">Glowing Finger Ink</span>
            <div className="mt-2 bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] font-black">
              +20 Stars ⭐
            </div>
          </button>

          {/* Island 4: Nursery Rhymes */}
          <button
            onClick={() => {
              sounds.playPop();
              setCurrentView('rhymes');
            }}
            className="group p-5 rounded-[32px] bg-gradient-to-b from-[#9D4EDD] to-[#7B2CBF] text-white flex flex-col items-center text-center shadow-lg hover:scale-105 active:scale-95 transition-all border-b-[6px] border-[#5A189A] active:border-b-0 active:translate-y-1.5 cursor-pointer relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center text-4xl shadow-inner mb-2 group-hover:scale-110 transition-transform">
              🎵
            </div>
            <span className="text-base font-black font-fun drop-shadow-sm">Rhyme Grove</span>
            <span className="text-[11px] font-bold opacity-90 mt-0.5">Twinkle & Bus Songs</span>
            <div className="mt-2 bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] font-black">
              Sing Along!
            </div>
          </button>

          {/* Island 5: Robo Step Maze */}
          <button
            onClick={() => startInteractiveGame('coding', 'bot-maze')}
            className="group p-5 rounded-[32px] bg-gradient-to-b from-[#FF9F1C] to-[#F3722C] text-white flex flex-col items-center text-center shadow-lg hover:scale-105 active:scale-95 transition-all border-b-[6px] border-[#C95318] active:border-b-0 active:translate-y-1.5 cursor-pointer relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center text-4xl shadow-inner mb-2 group-hover:scale-110 transition-transform">
              🤖
            </div>
            <span className="text-base font-black font-fun drop-shadow-sm">Robo Gem Maze</span>
            <span className="text-[11px] font-bold opacity-90 mt-0.5">Step 1, Step 2, Gem!</span>
            <div className="mt-2 bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] font-black">
              +15 Stars ⭐
            </div>
          </button>

          {/* Island 6: Mascot Pet Room */}
          <button
            onClick={() => {
              sounds.playPop();
              setCurrentView('pet-room');
            }}
            className="group p-5 rounded-[32px] bg-gradient-to-b from-[#FF5964] to-[#E03A46] text-white flex flex-col items-center text-center shadow-lg hover:scale-105 active:scale-95 transition-all border-b-[6px] border-[#B7232E] active:border-b-0 active:translate-y-1.5 cursor-pointer relative overflow-hidden"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center text-4xl shadow-inner mb-2 group-hover:scale-110 transition-transform">
              🐾
            </div>
            <span className="text-base font-black font-fun drop-shadow-sm">Pet Sanctuary</span>
            <span className="text-[11px] font-bold opacity-90 mt-0.5">Feed, Pet & Dress</span>
            <div className="mt-2 bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] font-black">
              Sparky Lv.3
            </div>
          </button>
        </div>
      </div>

      {/* 3. 🦁 ANIMAL PHONICS SAFARI (Tap Letters & Hear Funny Sounds) */}
      <div className="p-6 md:p-8 rounded-[36px] bg-white dark:bg-slate-900 border-3 border-amber-200 dark:border-amber-800 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🦁</span>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white font-fun">
                Animal Phonics Zoo
              </h3>
            </div>
            <p className="text-xs font-bold text-slate-500 mt-0.5">
              Tap any letter card to hear what letter sound it makes! (+5 Stars each)
            </p>
          </div>

          <button
            onClick={() => readAloud('Welcome to the Animal Phonics Zoo! Tap on alligator, bear, cat, and duck to hear their sounds!')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-amber-100 hover:bg-amber-200 dark:bg-amber-950 text-amber-900 dark:text-amber-200 text-xs font-black transition self-start sm:self-auto cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Hear Zoo Guide</span>
          </button>
        </div>

        {/* 8 Chunky Animal Phonics Cards with Bubbly Depth */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
          {PHONICS_CARDS.map((card) => (
            <button
              key={card.letter}
              onClick={() => handleCardTap(card)}
              className={`p-4 rounded-[28px] bg-gradient-to-b ${card.bgGrad} border-3 ${card.borderCol} flex flex-col items-center text-center shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer group`}
            >
              <span className="text-5xl mb-1 filter drop-shadow-sm group-hover:scale-125 transition-transform">
                {card.emoji}
              </span>
              <span className={`text-2xl font-black font-fun ${card.color}`}>
                {card.letter}
              </span>
              <span className="text-[11px] font-black text-slate-700 dark:text-slate-300 mt-0.5">
                {card.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. ✨ SHAPE & COLOR MAGIC COLLECTOR */}
      <div className="p-6 md:p-8 rounded-[36px] bg-white dark:bg-slate-900 border-3 border-indigo-200 dark:border-indigo-800 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✨</span>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white font-fun">
                Magic Shape & Color Safari
              </h3>
            </div>
            <p className="text-xs font-bold text-slate-500 mt-0.5">
              Tap shapes to fill the rainbow jar! Found ({tappedShapes.length}/{SHAPE_PALETTE.length})
            </p>
          </div>

          {/* Reset button */}
          {tappedShapes.length > 0 && (
            <button
              onClick={() => {
                sounds.playPop();
                setTappedShapes([]);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 text-xs font-bold transition self-start sm:self-auto cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Shapes</span>
            </button>
          )}
        </div>

        {/* Shape Buttons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {SHAPE_PALETTE.map((shape) => {
            const isFound = tappedShapes.includes(shape.id);

            return (
              <button
                key={shape.id}
                onClick={() => handleShapeTap(shape)}
                className={`p-5 rounded-[30px] border-3 ${shape.border} flex flex-col items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-md cursor-pointer relative overflow-hidden ${
                  isFound
                    ? `${shape.color} text-white ring-4 ring-amber-300 shadow-lg scale-105`
                    : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200'
                }`}
              >
                {isFound && (
                  <span className="absolute top-2 right-2 text-xs">✨</span>
                )}
                <span className="text-5xl mb-2 filter drop-shadow-sm animate-pulse">
                  {shape.symbol}
                </span>
                <span className="text-base font-black font-fun">
                  {shape.name}
                </span>
                <span className="text-[10px] font-bold opacity-80 mt-0.5">
                  {isFound ? 'Unlocked! ⭐' : 'Tap to hear'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
