import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds, speakText, stopSpeaking } from '../../utils/audio';
import { ArrowLeft, Volume2, Play, Square, Award, CheckCircle, HelpCircle, Timer } from 'lucide-react';

interface ReadingFluencyGameProps {
  onBack: () => void;
}

interface Passage {
  id: string;
  title: string;
  gradeLevel: 'pre-primary' | 'primary' | 'middle-school' | 'high-school';
  words: string[];
  question: string;
  options: string[];
  correctAnswer: number;
}

const PASSAGES: Passage[] = [
  {
    id: 'pass-pre',
    title: 'Sunny Bear & The Little Blue Bird',
    gradeLevel: 'pre-primary',
    words: ['The', 'sun', 'is', 'big', 'and', 'bright.', 'A', 'little', 'blue', 'bird', 'sings', 'in', 'the', 'green', 'tree.', 'Bear', 'smiles', 'and', 'says', 'hello!'],
    question: 'What color is the little bird in the tree?',
    options: ['Blue', 'Purple', 'Orange'],
    correctAnswer: 0,
  },
  {
    id: 'pass-pri',
    title: 'The Secret Clockwork Garden',
    gradeLevel: 'primary',
    words: ['Deep', 'inside', 'the', 'quiet', 'forest,', 'Maya', 'discovered', 'an', 'ancient', 'clockwork', 'garden.', 'Brass', 'butterflies', 'fluttered', 'between', 'copper', 'petals.', 'When', 'she', 'turned', 'the', 'golden', 'key,', 'the', 'entire', 'grove', 'chimed', 'a', 'gentle', 'melody.'],
    question: 'What happened when Maya turned the golden key?',
    options: ['The grove chimed a melody', 'A dragon appeared', 'The rain started falling'],
    correctAnswer: 0,
  },
  {
    id: 'pass-mid',
    title: 'Perseverance on Mars: The Crater Mission',
    gradeLevel: 'middle-school',
    words: ['Navigating', 'the', 'rugged', 'slopes', 'of', 'Jezero', 'Crater,', 'the', 'autonomous', 'rover', 'analyzed', 'ancient', 'sediment', 'layers.', 'Spectrometers', 'detected', 'clay', 'minerals', 'formed', 'billions', 'of', 'years', 'ago', 'in', 'warm', 'standing', 'water,', 'confirming', 'a', 'habitable', 'past.'],
    question: 'What did the spectrometers detect in the sediment layers?',
    options: ['Clay minerals formed in water', 'Volcanic lava tubes', 'Frozen nitrogen crystals'],
    correctAnswer: 0,
  },
  {
    id: 'pass-high',
    title: 'Quantum Entanglement & Information Horizons',
    gradeLevel: 'high-school',
    words: ['Entangled', 'particle', 'pairs', 'maintain', 'correlated', 'states', 'irrespective', 'of', 'spatial', 'separation.', 'Contemporary', 'quantum', 'cryptography', 'leverages', 'this', 'fundamental', 'property', 'to', 'establish', 'unconditionally', 'secure', 'communication', 'channels.'],
    question: 'Why does quantum cryptography utilize entangled states?',
    options: ['To establish unconditionally secure channels', 'To generate infinite battery power', 'To reverse entropy'],
    correctAnswer: 0,
  },
];

export const ReadingFluencyGame: React.FC<ReadingFluencyGameProps> = ({ onBack }) => {
  const { activeStudent, addStars, unlockBadge, readAloud, recordActivityAttempt } = useApp();
  const currentGrade = activeStudent.gradeLevel;

  const currentPassage =
    PASSAGES.find((p) => p.gradeLevel === currentGrade) || PASSAGES[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerActive) {
      interval = setInterval(() => {
        setElapsedSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const handleStartReadAlong = () => {
    sounds.playPop();
    setIsPlaying(true);
    setTimerActive(true);
    const fullText = currentPassage.words.join(' ');
    speakText(fullText);

    // Approximate word highlighting
    let index = 0;
    const wordInterval = setInterval(() => {
      if (index < currentPassage.words.length) {
        setHighlightedIndex(index);
        index++;
      } else {
        clearInterval(wordInterval);
        setIsPlaying(false);
        setHighlightedIndex(-1);
      }
    }, 450);
  };

  const handleStop = () => {
    stopSpeaking();
    setIsPlaying(false);
    setTimerActive(false);
    setHighlightedIndex(-1);
  };

  const handleWordTap = (word: string, index: number) => {
    sounds.playPop();
    setHighlightedIndex(index);
    speakText(word.replace(/[^a-zA-Z]/g, ''));
    setTimeout(() => {
      if (!isPlaying) setHighlightedIndex(-1);
    }, 1000);
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentPassage.correctAnswer;
    const topic =
      currentGrade === 'pre-primary'
        ? 'Alphabet & Phonics'
        : currentGrade === 'high-school'
        ? 'Literary Analysis'
        : 'Reading Comprehension';

    recordActivityAttempt({
      studentId: activeStudent.id,
      topic,
      subject: 'english',
      gradeLevel: activeStudent.gradeLevel,
      activityType: 'interactive_game',
      totalQuestions: 1,
      correctAnswers: isCorrect ? 1 : 0,
      score: isCorrect ? 100 : 0,
      hintsUsed: 0,
      timeSpentSeconds: elapsedSeconds > 0 ? elapsedSeconds : 20,
    });

    if (isCorrect) {
      sounds.playCelebration();
      addStars(30);
      unlockBadge('badge-reading-hero');
    } else {
      sounds.playGentleBoing();
    }
  };

  const wordsCount = currentPassage.words.length;
  const calculatedWPM = elapsedSeconds > 0 ? Math.round((wordsCount / elapsedSeconds) * 60) : 0;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hub</span>
        </button>

        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-xl">
            <Timer className="w-4 h-4" />
            <span>Time: {elapsedSeconds}s</span>
          </div>
          {elapsedSeconds > 2 && (
            <div className="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-xl">
              ~{calculatedWPM} WPM
            </div>
          )}
        </div>
      </div>

      {/* Main Title */}
      <div className="my-6 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-fun">
          📖 {currentPassage.title}
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
          Tap individual words to hear pronunciations, or start automated read-along with speech pacing.
        </p>
      </div>

      {/* Audio Playback Controls */}
      <div className="flex items-center justify-center gap-3 mb-6">
        {!isPlaying ? (
          <button
            onClick={handleStartReadAlong}
            className="flex items-center gap-2 px-6 py-2.5 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-95 shadow-md active:scale-95 transition cursor-pointer"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>Read Story Aloud</span>
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 px-6 py-2.5 rounded-2xl font-bold text-white bg-rose-500 hover:bg-rose-600 shadow-md active:scale-95 transition cursor-pointer"
          >
            <Square className="w-5 h-5 fill-white" />
            <span>Pause Narration</span>
          </button>
        )}
      </div>

      {/* Reading Passage Area */}
      <div className="p-6 md:p-8 rounded-3xl bg-amber-50/50 dark:bg-slate-800/40 border border-amber-100 dark:border-slate-700/60 leading-loose text-lg md:text-2xl font-medium text-slate-800 dark:text-slate-200">
        <div className="flex flex-wrap gap-2 md:gap-3">
          {currentPassage.words.map((word, idx) => {
            const isHighlighted = highlightedIndex === idx;
            return (
              <span
                key={idx}
                onClick={() => handleWordTap(word, idx)}
                className={`cursor-pointer px-2 py-1 rounded-xl transition-all duration-200 select-none ${
                  isHighlighted
                    ? 'bg-amber-300 dark:bg-amber-500 text-slate-900 font-bold scale-110 shadow-sm'
                    : 'hover:bg-amber-100 dark:hover:bg-slate-700'
                }`}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>

      {/* Comprehension Check */}
      <div className="mt-8 p-6 bg-slate-50 dark:bg-slate-800/80 rounded-3xl border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100 text-base md:text-lg">
            <HelpCircle className="w-5 h-5 text-indigo-500" />
            <span>Comprehension Check:</span>
          </div>
          <button
            onClick={() => readAloud(currentPassage.question)}
            title="Read Question"
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 hover:text-indigo-600"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-slate-700 dark:text-slate-300 font-semibold mb-4 text-base md:text-lg">
          {currentPassage.question}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {currentPassage.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentPassage.correctAnswer;
            let btnClass = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-400';

            if (isAnswered) {
              if (isCorrect) {
                btnClass = 'bg-emerald-500 text-white border-emerald-600';
              } else if (isSelected) {
                btnClass = 'bg-rose-500 text-white border-rose-600';
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`p-4 rounded-2xl border-2 font-bold text-left transition-all ${btnClass}`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-white" />}
                </div>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-4 text-center">
            {selectedOption === currentPassage.correctAnswer ? (
              <p className="text-emerald-600 dark:text-emerald-400 font-bold">
                🎉 Wonderful comprehension! +30 Stars added to your cabinet.
              </p>
            ) : (
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Good attempt! Review the highlighted words above to verify the detail.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
