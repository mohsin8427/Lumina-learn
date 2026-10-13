import React, { useRef, useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { ArrowLeft, Volume2, RotateCcw, Check, Sparkles, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LetterTracingGameProps {
  onBack: () => void;
}

const TRACE_TARGETS = [
  { char: 'A', word: 'Apple', sound: 'A says ah for Apple!', hint: 'Start at the top point and draw down both sides, then cross!' },
  { char: 'B', word: 'Bear', sound: 'B says buh for Bear!', hint: 'Draw down line, then two round curves!' },
  { char: 'C', word: 'Cat', sound: 'C says kuh for Cat!', hint: 'Curve around like a crescent moon!' },
  { char: 'S', word: 'Sun', sound: 'S says sss for Sun!', hint: 'Curve left, then right like a friendly snake!' },
  { char: '1', word: 'One Star', sound: 'Number One! Just one stroke down.', hint: 'Straight line down from top to bottom!' },
  { char: '2', word: 'Two Shoes', sound: 'Number Two! Curve around and slide right.', hint: 'Around and back on the railroad track!' },
];

const BRUSH_COLORS = [
  { name: 'Gold Sparkle', hex: '#F59E0B' },
  { name: 'Neon Sky', hex: '#0EA5E9' },
  { name: 'Magic Violet', hex: '#8B5CF6' },
  { name: 'Berry Pink', hex: '#EC4899' },
  { name: 'Emerald', hex: '#10B981' },
];

export const LetterTracingGame: React.FC<LetterTracingGameProps> = ({ onBack }) => {
  const { addStars, unlockBadge, readAloud } = useApp();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(BRUSH_COLORS[0].hex);
  const [brushWidth, setBrushWidth] = useState(18);
  const [drawnPixelsCount, setDrawnPixelsCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const current = TRACE_TARGETS[currentIndex];

  useEffect(() => {
    readAloud(current.sound);
    clearCanvas();
  }, [currentIndex]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setDrawnPixelsCount(0);
    setIsCompleted(false);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    isDrawingRef.current = true;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = selectedColor;
    ctx.lineWidth = brushWidth;

    sounds.playPop();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    setDrawnPixelsCount((p) => p + 1);
  };

  const stopDrawing = () => {
    isDrawingRef.current = false;
  };

  const handleVerify = () => {
    if (drawnPixelsCount < 15) {
      sounds.playGentleBoing();
      readAloud('Try drawing the whole letter with your finger or mouse!');
      return;
    }

    sounds.playCelebration();
    setIsCompleted(true);
    addStars(20);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
    });
    readAloud(`Super tracing! You mastered ${current.char} for ${current.word}!`);

    if (currentIndex >= 3) {
      unlockBadge('badge-alpha');
    }
  };

  const handleNext = () => {
    sounds.playPop();
    setCurrentIndex((prev) => (prev + 1) % TRACE_TARGETS.length);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm animate-fadeIn">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Learning Hub</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => readAloud(current.hint)}
            title="Read Guide"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold text-xs"
          >
            <Volume2 className="w-4 h-4" />
            <span>Voice Hint</span>
          </button>
        </div>
      </div>

      {/* Main Title & Phonics Sound */}
      <div className="my-4 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-fun">
          ✍️ Magic Finger Letter & Number Tracing
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {current.sound} · {current.hint}
        </p>
      </div>

      {/* Interactive Tracing Workspace */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 my-4">
        {/* Canvas with Background Outline Guide */}
        <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-3xl border-4 border-dashed border-indigo-300 dark:border-indigo-700 bg-amber-50/40 dark:bg-slate-800/40 shadow-inner flex items-center justify-center select-none overflow-hidden touch-none">
          {/* Guide Letter Ghost */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <span className="text-[170px] md:text-[210px] font-black text-indigo-200 dark:text-indigo-900/50 font-fun leading-none tracking-tighter">
              {current.char}
            </span>
          </div>

          {/* Stroke Canvas */}
          <canvas
            ref={canvasRef}
            width={320}
            height={384}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="absolute inset-0 w-full h-full cursor-crosshair z-10"
          />
        </div>

        {/* Color Palette & Brush Controls */}
        <div className="space-y-4 flex flex-col items-center md:items-start">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase block mb-2">Magic Ink Color</span>
            <div className="flex gap-2">
              {BRUSH_COLORS.map((col) => (
                <button
                  key={col.hex}
                  onClick={() => {
                    sounds.playPop();
                    setSelectedColor(col.hex);
                  }}
                  style={{ backgroundColor: col.hex }}
                  className={`w-9 h-9 rounded-full transition-transform shadow-md ${
                    selectedColor === col.hex ? 'scale-125 ring-4 ring-slate-400 dark:ring-slate-600' : 'hover:scale-110'
                  }`}
                  title={col.name}
                />
              ))}
            </div>
          </div>

          <div className="w-full">
            <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Brush Thickness</span>
            <input
              type="range"
              min="10"
              max="30"
              value={brushWidth}
              onChange={(e) => setBrushWidth(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="flex flex-col gap-2 w-full pt-2">
            <button
              onClick={handleVerify}
              className="py-3 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-95 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 active:scale-95 transition cursor-pointer"
            >
              <Check className="w-5 h-5" />
              <span>Check My Tracing</span>
            </button>

            <button
              onClick={clearCanvas}
              className="py-2.5 px-6 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Erase & Try Again</span>
            </button>

            <button
              onClick={handleNext}
              className="py-2.5 px-6 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 font-bold text-xs transition"
            >
              Next Letter ({current.char} ➔)
            </button>
          </div>
        </div>
      </div>

      {isCompleted && (
        <div className="p-4 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 text-center font-bold text-sm border border-emerald-300 animate-soft-bounce">
          🎉 Incredible Job! You traced "{current.char}" like a master artist! +20 Stars awarded!
        </div>
      )}
    </div>
  );
};
