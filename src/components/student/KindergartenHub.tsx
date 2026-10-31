import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds, speakText } from '../../utils/audio';
import { AdaptiveRecommendationsCard } from './AdaptiveRecommendationsCard';
import { CurriculumChapterBrowser } from './CurriculumChapterBrowser';
import {
  Volume2,
  Award,
  Sparkles,
  Star,
  Heart,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw,
  Music,
  Compass,
  Trophy,
  FastForward,
  ChevronLeft,
  ChevronRight,
  X,
  Smile,
  HelpCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PhonicsCard {
  letter: string;
  name: string;
  emoji: string;
  sound: string;
  phoneme: string;
  mouthGuide: string;
  onomatopoeia: string;
  soundFxKey: string;
  color: string;
  borderCol: string;
  bgGrad: string;
}

const PHONICS_CARDS_A_TO_Z: PhonicsCard[] = [
  { letter: 'A', name: 'Alligator', emoji: '🐊', sound: 'A says ah for Alligator! Chomp chomp!', phoneme: '/æ/ /æ/', mouthGuide: 'Open your mouth wide like taking a big bite of an apple!', onomatopoeia: 'CHOMP CHOMP!', soundFxKey: 'roar', color: 'text-emerald-600', borderCol: 'border-emerald-500', bgGrad: 'from-emerald-100 to-teal-100 dark:from-emerald-950/60 dark:to-teal-950/60' },
  { letter: 'B', name: 'Bear', emoji: '🐻', sound: 'B says buh for Big Bear! Grrr!', phoneme: '/b/ /b/', mouthGuide: 'Press your lips together and pop them open!', onomatopoeia: 'GRRR!', soundFxKey: 'bear', color: 'text-amber-700', borderCol: 'border-amber-600', bgGrad: 'from-amber-100 to-orange-100 dark:from-amber-950/60 dark:to-orange-950/60' },
  { letter: 'C', name: 'Cat', emoji: '🐱', sound: 'C says kuh for Cute Cat! Meow meow!', phoneme: '/k/ /k/', mouthGuide: 'Raise the back of your tongue to the roof of your mouth!', onomatopoeia: 'MEOW MEOW!', soundFxKey: 'cat', color: 'text-purple-600', borderCol: 'border-purple-500', bgGrad: 'from-purple-100 to-pink-100 dark:from-purple-950/60 dark:to-pink-950/60' },
  { letter: 'D', name: 'Duck', emoji: '🦆', sound: 'D says duh for Dancing Duck! Quack quack!', phoneme: '/d/ /d/', mouthGuide: 'Tap the tip of your tongue behind your front teeth!', onomatopoeia: 'QUACK QUACK!', soundFxKey: 'duck', color: 'text-yellow-600', borderCol: 'border-yellow-500', bgGrad: 'from-yellow-100 to-amber-100 dark:from-yellow-950/60 dark:to-amber-950/60' },
  { letter: 'E', name: 'Elephant', emoji: '🐘', sound: 'E says eh for Elephant! Pawoo!', phoneme: '/ɛ/ /ɛ/', mouthGuide: 'Smile gently and open your mouth half way!', onomatopoeia: 'PAWOO!', soundFxKey: 'roar', color: 'text-sky-600', borderCol: 'border-sky-500', bgGrad: 'from-sky-100 to-blue-100 dark:from-sky-950/60 dark:to-blue-950/60' },
  { letter: 'F', name: 'Frog', emoji: '🐸', sound: 'F says fff for Frog! Ribbit ribbit hop!', phoneme: '/f/ /f/', mouthGuide: 'Touch your top teeth to your bottom lip and blow air!', onomatopoeia: 'RIBBIT HOP!', soundFxKey: 'frog', color: 'text-green-600', borderCol: 'border-green-500', bgGrad: 'from-green-100 to-lime-100 dark:from-green-950/60 dark:to-lime-950/60' },
  { letter: 'G', name: 'Giraffe', emoji: '🦒', sound: 'G says guh for Giraffe! Munching tall leaves!', phoneme: '/ɡ/ /ɡ/', mouthGuide: 'Gently make a gulping sound at the back of your throat!', onomatopoeia: 'MUNCH MUNCH!', soundFxKey: 'boing', color: 'text-orange-600', borderCol: 'border-orange-500', bgGrad: 'from-orange-100 to-amber-100 dark:from-orange-950/60 dark:to-amber-950/60' },
  { letter: 'H', name: 'Happy Lion', emoji: '🦁', sound: 'H says hah for Happy Lion! Rawr with a smile!', phoneme: '/h/ /h/', mouthGuide: 'Breathe out warm soft air like laughing softly!', onomatopoeia: 'RAWR!', soundFxKey: 'lion', color: 'text-rose-600', borderCol: 'border-rose-500', bgGrad: 'from-rose-100 to-pink-100 dark:from-rose-950/60 dark:to-pink-950/60' },
  { letter: 'I', name: 'Iguana', emoji: '🦎', sound: 'I says ih for Green Iguana! Slither slither!', phoneme: '/ɪ/ /ɪ/', mouthGuide: 'Make a little smile and lift your tongue up!', onomatopoeia: 'SLITHER!', soundFxKey: 'boing', color: 'text-teal-600', borderCol: 'border-teal-500', bgGrad: 'from-teal-100 to-emerald-100 dark:from-teal-950/60 dark:to-emerald-950/60' },
  { letter: 'J', name: 'Jaguar', emoji: '🐆', sound: 'J says juh for Speedy Jaguar! Zoom zoom!', phoneme: '/dʒ/ /dʒ/', mouthGuide: 'Pucker your lips slightly and pop the sound out!', onomatopoeia: 'ZOOM ZOOM!', soundFxKey: 'roar', color: 'text-amber-600', borderCol: 'border-amber-500', bgGrad: 'from-amber-100 to-yellow-100 dark:from-amber-950/60 dark:to-yellow-950/60' },
  { letter: 'K', name: 'Kangaroo', emoji: '🦘', sound: 'K says kuh for Kangaroo! Boing boing hop!', phoneme: '/k/ /k/', mouthGuide: 'Click the back of your tongue firmly!', onomatopoeia: 'BOING HOP!', soundFxKey: 'kangaroo', color: 'text-orange-600', borderCol: 'border-orange-500', bgGrad: 'from-orange-100 to-rose-100 dark:from-orange-950/60 dark:to-rose-950/60' },
  { letter: 'L', name: 'Llama', emoji: '🦙', sound: 'L says lll for Lovely Llama! Trot trot trot!', phoneme: '/l/ /l/', mouthGuide: 'Press the tip of your tongue behind your top front teeth!', onomatopoeia: 'TROT TROT!', soundFxKey: 'boing', color: 'text-fuchsia-600', borderCol: 'border-fuchsia-500', bgGrad: 'from-fuchsia-100 to-pink-100 dark:from-fuchsia-950/60 dark:to-pink-950/60' },
  { letter: 'M', name: 'Monkey', emoji: '🐒', sound: 'M says mm for Silly Monkey! Ooh ooh aah aah!', phoneme: '/m/ /m/', mouthGuide: 'Close your lips tight and hum a warm sound!', onomatopoeia: 'OOH OOH AAH!', soundFxKey: 'boing', color: 'text-amber-800', borderCol: 'border-amber-700', bgGrad: 'from-amber-100 to-yellow-100 dark:from-amber-950/60 dark:to-yellow-950/60' },
  { letter: 'N', name: 'Narwhal', emoji: '🦛', sound: 'N says nnn for Ocean Narwhal! Splash in the waves!', phoneme: '/n/ /n/', mouthGuide: 'Open your lips gently and push air out through your nose!', onomatopoeia: 'SPLASH SPLASH!', soundFxKey: 'boing', color: 'text-cyan-600', borderCol: 'border-cyan-500', bgGrad: 'from-cyan-100 to-blue-100 dark:from-cyan-950/60 dark:to-blue-950/60' },
  { letter: 'O', name: 'Wise Owl', emoji: '🦉', sound: 'O says ah for Wise Owl! Hoot hoot at night!', phoneme: '/ɒ/ /ɒ/', mouthGuide: 'Make a round circle with your lips!', onomatopoeia: 'HOOT HOOT!', soundFxKey: 'boing', color: 'text-indigo-600', borderCol: 'border-indigo-500', bgGrad: 'from-indigo-100 to-purple-100 dark:from-indigo-950/60 dark:to-purple-950/60' },
  { letter: 'P', name: 'Penguin', emoji: '🐧', sound: 'P says puh for Penguin! Waddle waddle on ice!', phoneme: '/p/ /p/', mouthGuide: 'Press your lips together and puff out a gentle burst of air!', onomatopoeia: 'WADDLE WADDLE!', soundFxKey: 'boing', color: 'text-blue-600', borderCol: 'border-blue-500', bgGrad: 'from-blue-100 to-sky-100 dark:from-blue-950/60 dark:to-sky-950/60' },
  { letter: 'Q', name: 'Quick Quail', emoji: '🪶', sound: 'Q says kwuh for Quick Quail! Flap flutter!', phoneme: '/kw/ /kw/', mouthGuide: 'Start with your lips rounded then open them quick!', onomatopoeia: 'FLAP FLUTTER!', soundFxKey: 'boing', color: 'text-violet-600', borderCol: 'border-violet-500', bgGrad: 'from-violet-100 to-indigo-100 dark:from-violet-950/60 dark:to-indigo-950/60' },
  { letter: 'R', name: 'Rabbit', emoji: '🐰', sound: 'R says rrr for Rapid Rabbit! Hop hop hop fast!', phoneme: '/r/ /r/', mouthGuide: 'Curl the tip of your tongue slightly back!', onomatopoeia: 'HOP HOP HOP!', soundFxKey: 'boing', color: 'text-pink-600', borderCol: 'border-pink-500', bgGrad: 'from-pink-100 to-rose-100 dark:from-pink-950/60 dark:to-rose-950/60' },
  { letter: 'S', name: 'Snake', emoji: '🐍', sound: 'S says sss for Silly Snake! Hiss hiss in the grass!', phoneme: '/s/ /s/', mouthGuide: 'Keep your teeth close together and hiss air out softly!', onomatopoeia: 'HISS HISS!', soundFxKey: 'boing', color: 'text-emerald-700', borderCol: 'border-emerald-600', bgGrad: 'from-emerald-100 to-green-100 dark:from-emerald-950/60 dark:to-green-950/60' },
  { letter: 'T', name: 'Tiger', emoji: '🐯', sound: 'T says tuh for Terrific Tiger! Roar in the jungle!', phoneme: '/t/ /t/', mouthGuide: 'Tap your tongue tip behind top teeth and release!', onomatopoeia: 'ROAR!', soundFxKey: 'tiger', color: 'text-orange-700', borderCol: 'border-orange-600', bgGrad: 'from-orange-100 to-amber-100 dark:from-orange-950/60 dark:to-amber-950/60' },
  { letter: 'U', name: 'Unicorn', emoji: '🦄', sound: 'U says uh for Unique Unicorn! Magic sparkle wishes!', phoneme: '/ʌ/ /ʌ/', mouthGuide: 'Relax your mouth and say a warm happy sound!', onomatopoeia: 'SPARKLE!', soundFxKey: 'boing', color: 'text-purple-600', borderCol: 'border-purple-500', bgGrad: 'from-purple-100 to-pink-100 dark:from-purple-950/60 dark:to-pink-950/60' },
  { letter: 'V', name: 'Vulture', emoji: '🦇', sound: 'V says vvv for Velvet Bat! Flap wings in flight!', phoneme: '/v/ /v/', mouthGuide: 'Touch top teeth to bottom lip and buzz softly!', onomatopoeia: 'FLAP WINGS!', soundFxKey: 'boing', color: 'text-slate-700', borderCol: 'border-slate-600', bgGrad: 'from-slate-100 to-indigo-100 dark:from-slate-900 dark:to-indigo-950/60' },
  { letter: 'W', name: 'Whale', emoji: '🐳', sound: 'W says wuh for Wonderful Whale! Big ocean spout!', phoneme: '/w/ /w/', mouthGuide: 'Make a little tight circle with your lips then open!', onomatopoeia: 'OCEAN SPOUT!', soundFxKey: 'boing', color: 'text-sky-700', borderCol: 'border-sky-600', bgGrad: 'from-sky-100 to-cyan-100 dark:from-sky-950/60 dark:to-cyan-950/60' },
  { letter: 'X', name: 'Fox', emoji: '🦊', sound: 'X says ks for Clever Fox! Tip toe tip toe quiet!', phoneme: '/ks/ /ks/', mouthGuide: 'Say a little k sound followed by a soft s sound!', onomatopoeia: 'TIP TOE!', soundFxKey: 'boing', color: 'text-amber-700', borderCol: 'border-amber-600', bgGrad: 'from-amber-100 to-orange-100 dark:from-amber-950/60 dark:to-orange-950/60' },
  { letter: 'Y', name: 'Yak', emoji: '🐂', sound: 'Y says yuh for Yummy Yak! Strong stomp on mountain!', phoneme: '/j/ /j/', mouthGuide: 'Smile wide and raise the middle of your tongue!', onomatopoeia: 'STOMP STOMP!', soundFxKey: 'boing', color: 'text-stone-700', borderCol: 'border-stone-600', bgGrad: 'from-stone-100 to-amber-100 dark:from-stone-900 dark:to-amber-950/60' },
  { letter: 'Z', name: 'Zebra', emoji: '🦓', sound: 'Z says zzz for Zippy Zebra! Gallop with zigzag stripes!', phoneme: '/z/ /z/', mouthGuide: 'Buzz your voice with teeth close together like a bee!', onomatopoeia: 'ZIG ZAG GALLOP!', soundFxKey: 'boing', color: 'text-slate-800', borderCol: 'border-slate-700', bgGrad: 'from-slate-100 to-zinc-200 dark:from-slate-900 dark:to-zinc-800' },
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

  // Phonics Safari Auto-Reading Tour State
  const [isTourRunning, setIsTourRunning] = useState(false);
  const [activeTourIndex, setActiveTourIndex] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'A-G' | 'H-N' | 'O-T' | 'U-Z'>('all');
  const [spotlightModalOpen, setSpotlightModalOpen] = useState(false);
  const [spotlightCard, setSpotlightCard] = useState<PhonicsCard | null>(null);
  const [voiceMood, setVoiceMood] = useState<'happy' | 'singing' | 'excited'>('excited');

  // Quiz Mini Game State
  const [quizMode, setQuizMode] = useState(false);
  const [quizTarget, setQuizTarget] = useState<PhonicsCard | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  const isCancelledRef = useRef(false);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    return () => {
      isCancelledRef.current = true;
      window.speechSynthesis?.cancel();
    };
  }, []);

  const handleMascotTap = () => {
    sounds.playStarChime();
    const phrases = [
      `Rawr! You're a brilliant little star, ${activeStudent.name}!`,
      `Let's count numbers, trace glowing letters, and sing nursery rhymes!`,
      `You have ${activeStudent.stars} stars in your treasure jar! Super work!`,
      `Tap "Play A to Z Tour" to hear the whole alphabet safari one by one!`,
    ];
    const picked = phrases[Math.floor(Math.random() * phrases.length)];
    setMascotBubbleText(picked);
    speakText(picked, { mood: 'excited' });
  };

  const playExpressivePhonics = (card: PhonicsCard, moodOverride?: 'happy' | 'singing' | 'excited') => {
    const currentMood = moodOverride || voiceMood;

    // First trigger synthesized Web Audio animal sound effect if available
    sounds.playAnimalSound(card.soundFxKey);

    // Speak phonics with expressive pitch & tone
    speakText(card.sound, { mood: currentMood, pitch: currentMood === 'singing' ? 1.45 : 1.3 });
  };

  const handleCardTap = (card: PhonicsCard, index: number) => {
    if (quizMode && quizTarget) {
      // Handle quiz tap
      if (card.letter === quizTarget.letter) {
        sounds.playCelebration();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        addStars(15);
        setQuizScore((s) => s + 1);
        const victoryMsg = `Hooray! Excellent! You found ${card.name}! +15 Stars!`;
        setMascotBubbleText(victoryMsg);
        speakText(victoryMsg, { mood: 'excited' });
        // Pick next quiz target after brief delay
        setTimeout(startNewQuizRound, 2000);
      } else {
        sounds.playGentleBoing();
        const hintMsg = `That's ${card.name}! Try finding ${quizTarget.name} for letter ${quizTarget.letter}!`;
        setMascotBubbleText(hintMsg);
        speakText(hintMsg, { mood: 'happy' });
      }
      return;
    }

    if (isTourRunning) {
      stopAutoTour();
    }
    setActiveTourIndex(index);
    setSpotlightCard(card);
    setSpotlightModalOpen(true);
    setMascotBubbleText(card.sound);
    playExpressivePhonics(card);
    addStars(5);
  };

  // Continuous Reading: One-by-One A to Z Tour
  const startContinuousReadingTour = async (startIndex = 0) => {
    sounds.playStarChime();
    setQuizMode(false);
    setQuizTarget(null);
    setIsTourRunning(true);
    isCancelledRef.current = false;
    setActiveFilter('all');

    for (let i = startIndex; i < PHONICS_CARDS_A_TO_Z.length; i++) {
      if (isCancelledRef.current) break;

      setActiveTourIndex(i);
      const card = PHONICS_CARDS_A_TO_Z[i];
      setSpotlightCard(card);
      setMascotBubbleText(card.sound);

      // Play audio sound & speak expressively
      playExpressivePhonics(card, 'excited');

      addStars(3);

      // Scroll card gently into view
      if (cardRefs.current[i]) {
        cardRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Pacing delay between letters
      await new Promise((res) => setTimeout(res, 3000));
    }

    if (!isCancelledRef.current) {
      setIsTourRunning(false);
      setActiveTourIndex(null);
      sounds.playCelebration();
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 },
      });
      const grandFinale = `Hooray! Fantastic job ${activeStudent.name}! You completed the entire A to Z Phonics Tour! Here are 50 bonus stars!`;
      setMascotBubbleText(grandFinale);
      speakText(grandFinale, { mood: 'excited' });
      addStars(50);
    }
  };

  const stopAutoTour = () => {
    isCancelledRef.current = true;
    setIsTourRunning(false);
    window.speechSynthesis?.cancel();
    sounds.playPop();
  };

  // Quiz Mode Starter
  const startNewQuizRound = () => {
    const randomCard = PHONICS_CARDS_A_TO_Z[Math.floor(Math.random() * PHONICS_CARDS_A_TO_Z.length)];
    setQuizTarget(randomCard);
    const promptMsg = `Can you find the animal that starts with letter ${randomCard.letter}? ${randomCard.phoneme}?`;
    setMascotBubbleText(promptMsg);
    speakText(promptMsg, { mood: 'excited' });
  };

  const toggleQuizMode = () => {
    sounds.playPop();
    if (!quizMode) {
      stopAutoTour();
      setQuizMode(true);
      startNewQuizRound();
    } else {
      setQuizMode(false);
      setQuizTarget(null);
      setMascotBubbleText(`Hi ${activeStudent.name.split(' ')[0]}! Tap any animal card to explore!`);
    }
  };

  const handleShapeTap = (shape: typeof SHAPE_PALETTE[0]) => {
    sounds.playPop();
    speakText(shape.phrase, { mood: 'excited' });
    if (!tappedShapes.includes(shape.id)) {
      setTappedShapes((prev) => [...prev, shape.id]);
      addStars(10);
      if (tappedShapes.length + 1 === SHAPE_PALETTE.length) {
        sounds.playCelebration();
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.5 },
        });
        speakText("Hooray! You found all the magical shapes! Super job!", { mood: 'excited' });
      }
    }
  };

  const handleClaimDiploma = () => {
    sounds.playCelebration();
    confetti({
      particleCount: 90,
      spread: 85,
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

  const filteredCards = PHONICS_CARDS_A_TO_Z.filter((card) => {
    const letterCode = card.letter.charCodeAt(0);
    if (activeFilter === 'A-G') return letterCode >= 65 && letterCode <= 71;
    if (activeFilter === 'H-N') return letterCode >= 72 && letterCode <= 78;
    if (activeFilter === 'O-T') return letterCode >= 79 && letterCode <= 84;
    if (activeFilter === 'U-Z') return letterCode >= 85 && letterCode <= 90;
    return true;
  });

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* 1. PLAYFUL MASCOT HERO & STAR TREASURE JAR */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-[40px] bg-gradient-to-r from-[#FFD166] via-[#FFB703] to-[#FB8500] text-slate-900 shadow-[0_16px_36px_-10px_rgba(251,133,0,0.45)] border-4 border-amber-200 dark:border-amber-600">
        <div className="absolute top-2 right-12 w-28 h-28 bg-white/20 rounded-full blur-xl pointer-events-none animate-pulse" />
        <div className="absolute -bottom-6 left-1/3 w-36 h-36 bg-amber-400/30 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div
              onClick={handleMascotTap}
              className="relative cursor-pointer group select-none shrink-0"
              title="Tap Leo to hear cheerful messages!"
            >
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[36px] bg-white shadow-xl flex items-center justify-center text-7xl transform group-hover:scale-110 group-active:scale-95 transition-transform border-4 border-amber-400 ring-8 ring-white/40">
                <span className="animate-soft-bounce">🦁</span>
              </div>
              <span className="absolute -bottom-2 bg-purple-600 text-white text-[11px] font-black uppercase px-3 py-1 rounded-full shadow-md border-2 border-white">
                Tap Leo!
              </span>
            </div>

            <div className="max-w-md">
              <div className="relative bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-[28px] shadow-lg border-3 border-amber-300 dark:border-amber-700">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                    <span>🌟</span>
                    <span>Kindergarten Adventure</span>
                  </span>
                  <button
                    onClick={() => speakText(mascotBubbleText, { mood: 'excited' })}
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

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div
              onClick={() => {
                sounds.playStarChime();
                speakText(`You have ${activeStudent.stars} shiny gold stars in your treasure jar! Keep playing to collect more!`, { mood: 'excited' });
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

      {/* 1.5 🎯 ADAPTIVE LEARNING RECOMMENDATIONS & MASTERY MAP */}
      <AdaptiveRecommendationsCard />

      {/* 2. 🗺️ THE KINDERGARTEN ADVENTURE QUEST PATH */}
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

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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

      {/* 3. 🦁 COMPLETE A TO Z ANIMAL PHONICS ZOO WITH EXPRESSIVE VOICE & AUTO TOUR */}
      <div className="p-6 md:p-8 rounded-[36px] bg-white dark:bg-slate-900 border-3 border-amber-200 dark:border-amber-800 shadow-sm relative">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-3xl animate-bounce">🦁</span>
              <h3 className="text-xl md:text-3xl font-black text-slate-900 dark:text-white font-fun">
                Animal Phonics Zoo (A to Z)
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-500 mt-1">
              Tap any letter card, or tap <strong>"Play A to Z Tour"</strong> to hear them read one by one!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Find Animal Quiz Mode Toggle */}
            <button
              onClick={toggleQuizMode}
              className={`flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-black transition cursor-pointer border-b-4 ${
                quizMode
                  ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-800 shadow-md'
                  : 'bg-amber-100 hover:bg-amber-200 dark:bg-amber-950 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-800'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>{quizMode ? 'Exit Quiz Mode' : '🎯 Find the Animal Quiz!'}</span>
            </button>

            {/* Auto-Play Tour */}
            {!isTourRunning ? (
              <button
                onClick={() => startContinuousReadingTour(0)}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-sm shadow-md active:scale-95 transition cursor-pointer border-b-4 border-emerald-800"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Play A to Z Tour ▶️</span>
              </button>
            ) : (
              <button
                onClick={stopAutoTour}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black text-sm shadow-md active:scale-95 transition cursor-pointer border-b-4 border-rose-800 animate-pulse"
              >
                <Pause className="w-4 h-4 fill-white" />
                <span>Pause Safari Tour ⏸️</span>
              </button>
            )}
          </div>
        </div>

        {/* Expressive Voice Mood Switcher */}
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
            <Smile className="w-4 h-4 text-amber-500" />
            <span>Voice Expression:</span>
          </div>

          <div className="flex gap-1.5">
            {[
              { id: 'excited', label: '😃 Cheerful & Bouncy' },
              { id: 'singing', label: '🎵 Musical Melody' },
              { id: 'happy', label: '😊 Gentle & Slow' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  sounds.playPop();
                  setVoiceMood(m.id as any);
                  speakText(`Voice set to ${m.label}!`, { mood: m.id as any });
                }}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  voiceMood === m.id
                    ? 'bg-amber-400 text-amber-950 font-black shadow-sm'
                    : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Letter Group Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
          {[
            { id: 'all', label: 'All A–Z (26 Animals)' },
            { id: 'A-G', label: 'A – G (Letters 1–7)' },
            { id: 'H-N', label: 'H – N (Letters 8–14)' },
            { id: 'O-T', label: 'O – T (Letters 15–20)' },
            { id: 'U-Z', label: 'U – Z (Letters 21–26)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playPop();
                setActiveFilter(tab.id as any);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition shrink-0 ${
                activeFilter === tab.id
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 26 Complete Phonics Cards Grid with Dynamic Wiggle & Hover Animations */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-9 gap-3.5">
          {filteredCards.map((card) => {
            const originalIndex = PHONICS_CARDS_A_TO_Z.findIndex((c) => c.letter === card.letter);
            const isCurrentlyActive = activeTourIndex === originalIndex;

            return (
              <button
                key={card.letter}
                ref={(el) => {
                  cardRefs.current[originalIndex] = el;
                }}
                onClick={() => handleCardTap(card, originalIndex)}
                className={`p-3.5 sm:p-4 rounded-[26px] bg-gradient-to-b ${card.bgGrad} border-3 ${card.borderCol} flex flex-col items-center text-center shadow-md transition-all cursor-pointer group relative overflow-hidden ${
                  isCurrentlyActive
                    ? 'animate-border-glow ring-4 ring-amber-400 ring-offset-2 dark:ring-offset-slate-900 shadow-2xl z-20 bg-amber-200/60 dark:bg-amber-950/80 font-black'
                    : 'hover:border-amber-400 active:scale-95'
                }`}
              >
                {/* Floating sparkle particle */}
                {isCurrentlyActive && (
                  <span className="absolute top-1 left-1.5 text-xs animate-sparkle-float select-none">
                    ✨
                  </span>
                )}

                {/* Animated Equalizer Sound Bar Badge */}
                {isCurrentlyActive && (
                  <div className="absolute top-1.5 right-1.5 flex items-end gap-0.5 bg-amber-400/90 text-amber-950 px-1.5 py-1 rounded-full text-[10px] font-black shadow-sm">
                    <span className="w-1 bg-amber-950 rounded-full animate-eq-1" />
                    <span className="w-1 bg-amber-950 rounded-full animate-eq-2" />
                    <span className="w-1 bg-amber-950 rounded-full animate-eq-3" />
                  </div>
                )}

                <span className={`text-4xl sm:text-5xl mb-1 filter drop-shadow-md transition-transform ${isCurrentlyActive ? 'animate-dance-wiggle scale-110' : 'group-hover:animate-dance-wiggle group-hover:scale-110'}`}>
                  {card.emoji}
                </span>
                <span className={`text-xl sm:text-2xl font-black font-fun ${card.color}`}>
                  {card.letter}
                </span>
                <span className="text-[10px] sm:text-[11px] font-black text-slate-700 dark:text-slate-300 mt-0.5 line-clamp-1">
                  {card.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tour Status Bar if active */}
        {isTourRunning && activeTourIndex !== null && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-3">
              <span className="text-2xl animate-spin">🎡</span>
              <div>
                <span className="text-xs font-black uppercase text-amber-700 dark:text-amber-400">
                  Safari Tour in Progress
                </span>
                <div className="text-sm font-black text-slate-900 dark:text-white font-fun">
                  Reading Letter {PHONICS_CARDS_A_TO_Z[activeTourIndex].letter} ({activeTourIndex + 1} of 26) · {PHONICS_CARDS_A_TO_Z[activeTourIndex].name}
                </div>
              </div>
            </div>

            <div className="w-32 h-2 rounded-full bg-amber-200 dark:bg-amber-900 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${((activeTourIndex + 1) / 26) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 4. ANIMATED SPOTLIGHT STAGE MODAL (Focus View when any card is tapped) */}
      {spotlightModalOpen && spotlightCard && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[40px] border-4 border-amber-400 shadow-2xl p-6 sm:p-8 text-center overflow-hidden">
            {/* Close button */}
            <button
              onClick={() => setSpotlightModalOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Giant Animated Dancing Emoji */}
            <div className="w-32 h-32 mx-auto rounded-[36px] bg-gradient-to-tr from-amber-200 via-rose-200 to-indigo-200 dark:from-amber-950 dark:to-indigo-950 flex items-center justify-center text-8xl shadow-inner border-4 border-amber-300 mb-4 select-none">
              <span className="animate-bounce">{spotlightCard.emoji}</span>
            </div>

            <span className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full">
              Phonics Spotlight Stage
            </span>

            <h2 className={`text-4xl font-black font-fun my-2 ${spotlightCard.color}`}>
              {spotlightCard.letter} {spotlightCard.letter.toLowerCase()} · {spotlightCard.name}
            </h2>

            {/* Phoneme Sound & Onomatopoeia */}
            <div className="flex items-center justify-center gap-3 my-3">
              <span className="px-3 py-1 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-black text-lg font-mono">
                {spotlightCard.phoneme}
              </span>
              <span className="px-3 py-1 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-black text-sm">
                {spotlightCard.onomatopoeia}
              </span>
            </div>

            {/* Mouth Shape Guide */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 my-4 text-left flex items-start gap-2.5">
              <span className="text-2xl">👄</span>
              <div>
                <span className="font-black text-amber-600 dark:text-amber-400 block mb-0.5">
                  How to make this sound:
                </span>
                <span>{spotlightCard.mouthGuide}</span>
              </div>
            </div>

            {/* Replay Sound Button */}
            <button
              onClick={() => playExpressivePhonics(spotlightCard)}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-black text-base shadow-lg border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              <span>Listen Again with Expressive Voice 🔊</span>
            </button>
          </div>
        </div>
      )}

      {/* BALVATIKA / EYFS EARLY YEARS CURRICULUM */}
      <CurriculumChapterBrowser
        gradeLevel={activeStudent.gradeLevel}
        boardCode={activeStudent.boardCode || 'EYFS'}
      />

      {/* 5. ✨ SHAPE & COLOR MAGIC COLLECTOR */}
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
