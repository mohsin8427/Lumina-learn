import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { ArrowLeft, Sun, Droplets, Wind, Sparkles, Volume2, Zap, CheckCircle2 } from 'lucide-react';

interface ScienceLabGameProps {
  onBack: () => void;
}

export const ScienceLabGame: React.FC<ScienceLabGameProps> = ({ onBack }) => {
  const { addStars, unlockBadge, readAloud, activeStudent, recordActivityAttempt } = useApp();

  const [activeTab, setActiveTab] = useState<'photosynthesis' | 'circuit'>('photosynthesis');

  // Photosynthesis simulation state (0 to 100)
  const [sunlight, setSunlight] = useState(50);
  const [water, setWater] = useState(50);
  const [co2, setCo2] = useState(50);

  // Circuit simulator state
  const [switchClosed, setSwitchClosed] = useState(false);
  const [voltage, setVoltage] = useState(6); // 3V to 12V

  // Calculate photosynthesis efficiency
  const sunDiff = Math.abs(sunlight - 75);
  const waterDiff = Math.abs(water - 70);
  const co2Diff = Math.abs(co2 - 65);
  const totalDiff = sunDiff + waterDiff + co2Diff;
  const efficiency = Math.max(0, Math.min(100, Math.round(100 - totalDiff * 1.1)));
  const isOptimal = efficiency >= 88;

  const handleTestReaction = () => {
    recordActivityAttempt({
      studentId: activeStudent.id,
      topic: 'Photosynthesis',
      subject: 'science',
      gradeLevel: activeStudent.gradeLevel,
      activityType: 'interactive_game',
      totalQuestions: 1,
      correctAnswers: isOptimal ? 1 : 0,
      score: efficiency,
      hintsUsed: 0,
      timeSpentSeconds: 20,
    });

    if (isOptimal) {
      sounds.playCelebration();
      addStars(35);
      unlockBadge('badge-science-lab');
    } else {
      sounds.playPop();
    }
  };

  const handleToggleSwitch = () => {
    sounds.playPop();
    const next = !switchClosed;
    setSwitchClosed(next);
    if (next) {
      sounds.playStarChime();
      addStars(15);
      recordActivityAttempt({
        studentId: activeStudent.id,
        topic: 'Electric Circuits',
        subject: 'science',
        gradeLevel: activeStudent.gradeLevel,
        activityType: 'interactive_game',
        totalQuestions: 1,
        correctAnswers: 1,
        score: 100,
        hintsUsed: 0,
        timeSpentSeconds: 10,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hub</span>
        </button>

        {/* Experiment tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            onClick={() => setActiveTab('photosynthesis')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
              activeTab === 'photosynthesis'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            🌱 Plant Photosynthesis
          </button>
          <button
            onClick={() => setActiveTab('circuit')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
              activeTab === 'circuit'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            ⚡ Electric Circuit Lab
          </button>
        </div>
      </div>

      {/* Main Container */}
      {activeTab === 'photosynthesis' ? (
        <div className="py-6">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-fun">
                🌱 Ecosystem Photosynthesis Lab
              </h2>
              <button
                onClick={() =>
                  readAloud(
                    'Balance sunlight, water, and carbon dioxide to reach optimal photosynthesis efficiency and bloom the plant!'
                  )
                }
                className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              6CO₂ + 6H₂O + Sunlight ➔ C₆H₁₂O₆ (Glucose) + 6O₂ (Oxygen)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Visual terrarium */}
            <div className="p-6 rounded-3xl bg-gradient-to-b from-sky-100 via-emerald-50 to-amber-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center min-h-[280px]">
              <div className="relative flex flex-col items-center">
                {/* Sun indicator */}
                <div
                  style={{ opacity: sunlight / 100 }}
                  className="text-4xl absolute -top-12 -left-16 animate-pulse"
                >
                  ☀️
                </div>
                {/* Cloud indicator */}
                <div
                  style={{ opacity: co2 / 100 }}
                  className="text-3xl absolute -top-10 -right-14"
                >
                  💨
                </div>

                {/* Plant stage */}
                <div className="text-7xl transition-all duration-300 transform">
                  {efficiency > 85 ? '🌺' : efficiency > 50 ? '🪴' : '🌱'}
                </div>

                {/* Rain drops */}
                {water > 60 && (
                  <div className="text-xl mt-1 animate-bounce text-sky-500">
                    💧 💧 💧
                  </div>
                )}
              </div>

              {/* Status meter */}
              <div className="w-full mt-6 bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-600 dark:text-slate-400">Photosynthesis Rate</span>
                  <span className={isOptimal ? 'text-emerald-500 font-black' : 'text-slate-700 dark:text-slate-300'}>
                    {efficiency}% {isOptimal ? '🌟 OPTIMAL BLOOM!' : ''}
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${efficiency}%` }}
                    className={`h-full transition-all duration-300 ${
                      isOptimal ? 'bg-emerald-500' : efficiency > 50 ? 'bg-amber-400' : 'bg-rose-400'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="space-y-5 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-3xl border border-slate-200 dark:border-slate-700">
              <div>
                <div className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                  <span className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-500" />
                    Sunlight Intensity
                  </span>
                  <span>{sunlight}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={sunlight}
                  onChange={(e) => setSunlight(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                  <span className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-sky-500" />
                    Water Hydration
                  </span>
                  <span>{water}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={water}
                  onChange={(e) => setWater(Number(e.target.value))}
                  className="w-full accent-sky-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                  <span className="flex items-center gap-2">
                    <Wind className="w-4 h-4 text-purple-500" />
                    CO₂ Concentration
                  </span>
                  <span>{co2}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={co2}
                  onChange={(e) => setCo2(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              <button
                onClick={handleTestReaction}
                className="w-full py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-95 shadow-md active:scale-95 transition"
              >
                {isOptimal ? 'Claim Photosynthesis Reward (+35 Stars)' : 'Record Reaction Data'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Circuit Simulator */
        <div className="py-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-fun">
              ⚡ Closed Circuit Laboratory
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Toggle the switch to complete the electrical pathway and illuminate the bulb.
            </p>
          </div>

          <div className="max-w-md mx-auto p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col items-center">
            {/* The Bulb */}
            <div className="relative mb-8">
              <div
                className={`text-7xl transition-all duration-300 ${
                  switchClosed ? 'scale-110 drop-shadow-[0_0_25px_rgba(250,204,21,0.9)]' : 'grayscale opacity-60'
                }`}
              >
                💡
              </div>
              {switchClosed && (
                <div className="absolute -top-3 -right-3 text-amber-500 animate-spin">
                  ✨
                </div>
              )}
            </div>

            {/* Wire connection line */}
            <div className="w-full border-b-4 border-dashed border-indigo-400 mb-6 flex justify-between text-xs font-bold text-indigo-600 dark:text-indigo-300 px-2">
              <span>[+] Anode</span>
              <span>Wire Current: {switchClosed ? `${voltage}V Active` : '0V Open'}</span>
              <span>[-] Cathode</span>
            </div>

            {/* Switch button */}
            <button
              onClick={handleToggleSwitch}
              className={`px-8 py-4 rounded-2xl font-black text-lg transition-all shadow-md active:scale-95 ${
                switchClosed
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                  : 'bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-400'
              }`}
            >
              {switchClosed ? '🔘 Switch is CLOSED (Flowing)' : '⚪ Switch is OPEN (Broken)'}
            </button>

            <div className="mt-6 w-full text-center">
              <label className="text-xs font-bold text-slate-500 block mb-2">
                Battery Voltage: {voltage} Volts
              </label>
              <input
                type="range"
                min="3"
                max="12"
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-48 accent-indigo-500"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
