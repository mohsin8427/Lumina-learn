import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Sparkles,
  Music,
  CheckCircle2,
  Heart,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface KidsRhymesRoomProps {
  onBack: () => void;
}

interface Rhyme {
  id: string;
  title: string;
  emoji: string;
  themeColor: string;
  bgGradient: string;
  lines: string[];
  rhymePairs: { word1: string; word2: string }[];
  soundFx: { label: string; icon: string; soundText: string }[];
  didYouKnow: string;
}

const NURSERY_RHYMES: Rhyme[] = [
  {
    id: 'twinkle-star',
    title: 'Twinkle, Twinkle, Little Star',
    emoji: '⭐',
    themeColor: 'amber',
    bgGradient: 'from-amber-400 via-orange-300 to-indigo-900',
    lines: [
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
      'Up above the world so high,',
      'Like a diamond in the sky.',
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
    ],
    rhymePairs: [
      { word1: 'star', word2: 'are' },
      { word1: 'high', word2: 'sky' },
    ],
    soundFx: [
      { label: 'Chime', icon: '✨', soundText: 'Twinkle sparkle chime!' },
      { label: 'Night Owl', icon: '🦉', soundText: 'Hoot hoot in the starry night!' },
      { label: 'Shooting Star', icon: '🌠', soundText: 'Whoosh! Make a wish!' },
    ],
    didYouKnow: 'Stars twinkle because their light travels through Earth’s moving blanket of air!',
  },
  {
    id: 'wheels-on-bus',
    title: 'The Wheels on the Bus',
    emoji: '🚌',
    themeColor: 'yellow',
    bgGradient: 'from-yellow-400 via-amber-300 to-sky-500',
    lines: [
      'The wheels on the bus go round and round,',
      'Round and round, round and round.',
      'The wipers on the bus go swish, swish, swish,',
      'All through the town!',
      'The horn on the bus goes beep, beep, beep,',
      'All through the town!',
    ],
    rhymePairs: [
      { word1: 'round', word2: 'town' },
      { word1: 'swish', word2: 'wish' },
    ],
    soundFx: [
      { label: 'Horn', icon: '🎺', soundText: 'Beep beep! Honk honk!' },
      { label: 'Wipers', icon: '🌧️', soundText: 'Swish swish swish on the glass!' },
      { label: 'Doors', icon: '🚪', soundText: 'Open and shut! Welcome aboard!' },
    ],
    didYouKnow: 'School buses are painted bright yellow so everyone can spot them easily and stay safe!',
  },
  {
    id: 'humpty-dumpty',
    title: 'Humpty Dumpty',
    emoji: '🥚',
    themeColor: 'rose',
    bgGradient: 'from-rose-400 via-pink-300 to-indigo-600',
    lines: [
      'Humpty Dumpty sat on a wall,',
      'Humpty Dumpty had a great fall.',
      'All the king’s horses and all the king’s men,',
      'Couldn’t put Humpty together again!',
    ],
    rhymePairs: [
      { word1: 'wall', word2: 'fall' },
      { word1: 'men', word2: 'again' },
    ],
    soundFx: [
      { label: 'Boing', icon: '🤾', soundText: 'Boing boing balance on the wall!' },
      { label: 'Gallop', icon: '🐎', soundText: 'Clip clop clip clop horse gallop!' },
      { label: 'Trumpet', icon: '👑', soundText: 'Ta-da! Royal king fanfares!' },
    ],
    didYouKnow: 'Humpty Dumpty originally was a riddle from centuries ago where the answer was an egg!',
  },
  {
    id: 'baa-baa-sheep',
    title: 'Baa, Baa, Black Sheep',
    emoji: '🐑',
    themeColor: 'emerald',
    bgGradient: 'from-emerald-400 via-teal-300 to-sky-600',
    lines: [
      'Baa, baa, black sheep, have you any wool?',
      'Yes sir, yes sir, three bags full!',
      'One for the master, and one for the dame,',
      'And one for the little boy who lives down the lane.',
    ],
    rhymePairs: [
      { word1: 'wool', word2: 'full' },
      { word1: 'dame', word2: 'lane' },
    ],
    soundFx: [
      { label: 'Baa!', icon: '🐑', soundText: 'Baa baa! Warm fluffy wool!' },
      { label: 'Bells', icon: '🔔', soundText: 'Tinkle tinkle meadow bells!' },
      { label: 'Wind', icon: '🍃', soundText: 'Whoosh! Fresh green pasture breeze!' },
    ],
    didYouKnow: 'Sheep wool is naturally cozy, water-resistant, and keeps animals warm all winter!',
  },
  {
    id: 'row-boat',
    title: 'Row, Row, Row Your Boat',
    emoji: '🚣',
    themeColor: 'cyan',
    bgGradient: 'from-cyan-400 via-sky-300 to-indigo-600',
    lines: [
      'Row, row, row your boat,',
      'Gently down the stream,',
      'Merrily, merrily, merrily, merrily,',
      'Life is but a dream!',
    ],
    rhymePairs: [
      { word1: 'stream', word2: 'dream' },
      { word1: 'boat', word2: 'float' },
    ],
    soundFx: [
      { label: 'Splash', icon: '💦', soundText: 'Splish splash gently in the stream!' },
      { label: 'Birds', icon: '🐦', soundText: 'Chirp chirp riverbank singing!' },
      { label: 'Oars', icon: '🛶', soundText: 'Swish swish rowing forward!' },
    ],
    didYouKnow: 'Rowing is one of the oldest ways humans traveled down rivers and explored the oceans!',
  },
  {
    id: 'five-monkeys',
    title: 'Five Little Monkeys',
    emoji: '🐒',
    themeColor: 'purple',
    bgGradient: 'from-purple-400 via-pink-300 to-amber-500',
    lines: [
      'Five little monkeys jumping on the bed,',
      'One fell off and bumped his head!',
      'Mama called the doctor and the doctor said,',
      '“No more monkeys jumping on the bed!”',
    ],
    rhymePairs: [
      { word1: 'bed', word2: 'head' },
      { word1: 'said', word2: 'bed' },
    ],
    soundFx: [
      { label: 'Jump', icon: '🦘', soundText: 'Boing boing boing on the mattress!' },
      { label: 'Doctor', icon: '🩺', soundText: 'Listen carefully: Time for cozy rest!' },
      { label: 'Giggle', icon: '🤭', soundText: 'Hehe haha silly happy monkeys!' },
    ],
    didYouKnow: 'Counting rhymes help our brains learn subtraction numbers backwards by 1!',
  },
];

export const KidsRhymesRoom: React.FC<KidsRhymesRoomProps> = ({ onBack }) => {
  const { readAloud, addStars, unlockBadge } = useApp();

  const [currentRhymeIndex, setCurrentRhymeIndex] = useState(0);
  const [activeLineIndex, setActiveLineIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [foundPairs, setFoundPairs] = useState<string[]>([]);
  const isCancelledRef = useRef(false);

  const rhyme = NURSERY_RHYMES[currentRhymeIndex];

  useEffect(() => {
    setActiveLineIndex(null);
    setIsPlaying(false);
    isCancelledRef.current = true;
    window.speechSynthesis?.cancel();
  }, [currentRhymeIndex]);

  const handlePlayLine = (text: string, index: number) => {
    sounds.playPop();
    setActiveLineIndex(index);
    readAloud(text);
  };

  const handleStartKaraoke = async () => {
    sounds.playStarChime();
    setIsPlaying(true);
    isCancelledRef.current = false;

    for (let i = 0; i < rhyme.lines.length; i++) {
      if (isCancelledRef.current) break;
      setActiveLineIndex(i);
      const lineText = rhyme.lines[i];

      // Speak line
      readAloud(lineText);

      // Play soft chime note
      sounds.playPop();

      // Pause for natural speech pacing
      await new Promise((res) => setTimeout(res, 3200));
    }

    if (!isCancelledRef.current) {
      setIsPlaying(false);
      sounds.playCelebration();
      addStars(25);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
      readAloud(`Super singing! You finished ${rhyme.title}! +25 stars!`);
      unlockBadge('badge-reading-hero');
    }
  };

  const handleStopKaraoke = () => {
    isCancelledRef.current = true;
    setIsPlaying(false);
    window.speechSynthesis?.cancel();
  };

  const handlePairClick = (word1: string, word2: string) => {
    const key = `${word1}-${word2}`;
    if (!foundPairs.includes(key)) {
      sounds.playCelebration();
      setFoundPairs((prev) => [...prev, key]);
      addStars(15);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 },
      });
      readAloud(`Hooray! "${word1}" rhymes with "${word2}"!`);
    } else {
      sounds.playPop();
      readAloud(`"${word1}" and "${word2}" are rhyming buddies!`);
    }
  };

  const handleSoundEffect = (fx: { label: string; soundText: string }) => {
    sounds.playPop();
    readAloud(fx.soundText);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Learning Hub</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 font-bold text-xs">
            <Music className="w-4 h-4 text-purple-600" />
            <span>Rhyme & Rhythm Time</span>
          </div>
        </div>
      </div>

      {/* Rhyme Selector Carousel Pills */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 no-scrollbar">
        {NURSERY_RHYMES.map((r, idx) => (
          <button
            key={r.id}
            onClick={() => {
              sounds.playPop();
              setCurrentRhymeIndex(idx);
            }}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black transition-all shrink-0 flex items-center gap-2 border ${
              idx === currentRhymeIndex
                ? 'bg-purple-600 text-white border-purple-600 shadow-md scale-105'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            <span className="text-lg">{r.emoji}</span>
            <span>{r.title}</span>
          </button>
        ))}
      </div>

      {/* MAIN RHYME STAGE */}
      <div className="p-6 md:p-10 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 shadow-lg relative overflow-hidden">
        {/* Decorative Ambient Aura */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100 dark:bg-purple-950/20 rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* Title & Stage Controller */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-purple-100 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 flex items-center justify-center text-4xl shadow-sm">
              {rhyme.emoji}
            </div>
            <div>
              <span className="text-xs uppercase font-black tracking-widest text-purple-600 dark:text-purple-400">
                Sing-Along Nursery Rhyme
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white font-fun">
                {rhyme.title}
              </h2>
            </div>
          </div>

          {/* Karaoke Play / Pause Controls */}
          <div className="flex items-center gap-2">
            {!isPlaying ? (
              <button
                onClick={handleStartKaraoke}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black text-sm shadow-md active:scale-95 transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Play Karaoke 🎵</span>
              </button>
            ) : (
              <button
                onClick={handleStopKaraoke}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black text-sm shadow-md active:scale-95 transition cursor-pointer"
              >
                <Pause className="w-4 h-4 fill-white" />
                <span>Pause Song</span>
              </button>
            )}

            <button
              onClick={() => {
                sounds.playPop();
                setActiveLineIndex(null);
                isCancelledRef.current = true;
                setIsPlaying(false);
                window.speechSynthesis?.cancel();
              }}
              title="Reset"
              className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* LYRICS DISPLAY (Tap any line to hear it read!) */}
        <div className="my-8 space-y-3.5 max-w-2xl mx-auto text-center">
          {rhyme.lines.map((line, idx) => {
            const isCurrent = activeLineIndex === idx;

            return (
              <div
                key={idx}
                onClick={() => handlePlayLine(line, idx)}
                className={`p-3 sm:p-4 rounded-2xl transition-all cursor-pointer font-fun text-lg md:text-2xl font-black ${
                  isCurrent
                    ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 shadow-md scale-105 border-2 border-amber-300 dark:border-amber-700'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>{line}</span>
              </div>
            );
          })}
        </div>

        {/* INTERACTIVE RHYME SOUND FX BOARD */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Interactive Soundboard (Tap to hear sound effects!)</span>
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {rhyme.soundFx.map((fx, idx) => (
              <button
                key={idx}
                onClick={() => handleSoundEffect(fx)}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-purple-400 flex flex-col items-center text-center transition group active:scale-95"
              >
                <span className="text-3xl mb-1 group-hover:scale-125 transition-transform">
                  {fx.icon}
                </span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-fun">
                  {fx.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RHYMING WORD DETECTIVE (Phonemic awareness practice) */}
        <div className="mt-6 p-5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800">
          <h4 className="text-xs font-black uppercase tracking-wider text-purple-700 dark:text-purple-300 mb-2">
            🔍 Rhyming Word Detective (Tap pairs to earn +15 stars!)
          </h4>

          <div className="flex flex-wrap gap-2.5">
            {rhyme.rhymePairs.map((pair, idx) => {
              const pairKey = `${pair.word1}-${pair.word2}`;
              const isFound = foundPairs.includes(pairKey);

              return (
                <button
                  key={idx}
                  onClick={() => handlePairClick(pair.word1, pair.word2)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                    isFound
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700 hover:bg-purple-100'
                  }`}
                >
                  <span>"{pair.word1}" & "{pair.word2}"</span>
                  {isFound ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <span className="text-amber-500">⭐ +15</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fun Did You Know fact */}
        <div className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400 italic">
          💡 Fun Fact: {rhyme.didYouKnow}
        </div>
      </div>
    </div>
  );
};
