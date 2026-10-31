import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { ArrowLeft, Play, RotateCcw, Plus, Trash2, Trophy, HelpCircle, Volume2 } from 'lucide-react';

interface CodingGameProps {
  onBack: () => void;
}

type CommandType = 'forward' | 'turn-left' | 'turn-right' | 'collect';

interface BotPosition {
  x: number;
  y: number;
  direction: 0 | 90 | 180 | 270; // 0 = UP, 90 = RIGHT, 180 = DOWN, 270 = LEFT
}

export const CodingGame: React.FC<CodingGameProps> = ({ onBack }) => {
  const { activeStudent, addStars, unlockBadge, readAloud, recordActivityAttempt } = useApp();

  const GRID_SIZE = 5;
  const START_POS: BotPosition = { x: 0, y: 4, direction: 0 };
  const GEM_POS = { x: 2, y: 2 };
  const GOAL_POS = { x: 4, y: 0 };

  const [botPos, setBotPos] = useState<BotPosition>(START_POS);
  const [commands, setCommands] = useState<CommandType[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [gemCollected, setGemCollected] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const addCommand = (cmd: CommandType) => {
    if (isRunning) return;
    if (commands.length >= 14) return;
    sounds.playPop();
    setCommands((prev) => [...prev, cmd]);
  };

  const clearCommands = () => {
    if (isRunning) return;
    sounds.playPop();
    setCommands([]);
    resetBot();
  };

  const resetBot = () => {
    setBotPos(START_POS);
    setGemCollected(false);
    setMessage(null);
  };

  const executeProgram = async () => {
    if (commands.length === 0 || isRunning) return;
    setIsRunning(true);
    resetBot();

    let cur = { ...START_POS };
    let gotGem = false;

    for (let i = 0; i < commands.length; i++) {
      const cmd = commands[i];
      await new Promise((resolve) => setTimeout(resolve, 600));

      if (cmd === 'turn-left') {
        cur.direction = ((cur.direction - 90 + 360) % 360) as 0 | 90 | 180 | 270;
        sounds.playPop();
      } else if (cmd === 'turn-right') {
        cur.direction = ((cur.direction + 90) % 360) as 0 | 90 | 180 | 270;
        sounds.playPop();
      } else if (cmd === 'forward') {
        sounds.playPop();
        let nx = cur.x;
        let ny = cur.y;
        if (cur.direction === 0) ny -= 1; // Up
        else if (cur.direction === 90) nx += 1; // Right
        else if (cur.direction === 180) ny += 1; // Down
        else if (cur.direction === 270) nx -= 1; // Left

        // Bounds check
        if (nx >= 0 && nx < GRID_SIZE && ny >= 0 && ny < GRID_SIZE) {
          cur.x = nx;
          cur.y = ny;
        } else {
          sounds.playGentleBoing();
          setMessage('Ouch! Robot hit the boundary wall.');
          setIsRunning(false);
          return;
        }
      } else if (cmd === 'collect') {
        if (cur.x === GEM_POS.x && cur.y === GEM_POS.y) {
          sounds.playStarChime();
          gotGem = true;
          setGemCollected(true);
        } else {
          sounds.playGentleBoing();
          setMessage('No gem at this grid tile to collect!');
        }
      }

      setBotPos({ ...cur });
    }

    setIsRunning(false);

    const reachedGoal = cur.x === GOAL_POS.x && cur.y === GOAL_POS.y;
    const isSuccess = reachedGoal && gotGem;
    const topic =
      activeStudent.gradeLevel === 'pre-primary'
        ? 'Sequencing & Direction'
        : activeStudent.gradeLevel === 'high-school'
        ? 'Algorithms & Data Structures'
        : 'Algorithmic Loops';

    recordActivityAttempt({
      studentId: activeStudent.id,
      topic,
      subject: 'coding',
      gradeLevel: activeStudent.gradeLevel,
      activityType: 'interactive_game',
      totalQuestions: 1,
      correctAnswers: isSuccess ? 1 : 0,
      score: isSuccess ? 100 : reachedGoal ? 70 : 30,
      hintsUsed: 0,
      timeSpentSeconds: 20,
    });

    // Check goal condition
    if (reachedGoal) {
      if (gotGem) {
        sounds.playCelebration();
        setMessage('🌟 Fantastic! Robot collected the gem and reached the goal flag!');
        addStars(35);
        unlockBadge('badge-code-bot');
      } else {
        setMessage('Reached the flag, but forgot to collect the gem with the Collect command!');
      }
    } else {
      setMessage('Finished all instructions, but haven’t reached the goal flag yet.');
    }
  };

  const getDirArrow = (dir: number) => {
    if (dir === 0) return '⬆️';
    if (dir === 90) return '➡️';
    if (dir === 180) return '⬇️';
    return '⬅️';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hub</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              readAloud(
                'Help the robot collect the blue gem and reach the checkered goal flag! Build a program with Forward, Turn, and Collect.'
              )
            }
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300"
            title="Read Mission Aloud"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="my-4 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-fun">
          🤖 Robo-Code Pathfinder
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Program your robot using sequential command blocks. Collect the gem and navigate to the goal!
        </p>
      </div>

      {message && (
        <div className="mb-4 p-3 rounded-2xl text-center font-bold text-sm bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
          {message}
        </div>
      )}

      {/* Workspace Grid & Command Queue */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* The 5x5 Grid Maze */}
        <div className="p-4 bg-slate-100 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700 flex flex-col items-center">
          <div className="grid grid-cols-5 gap-2 w-full max-w-xs aspect-square">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
              const x = idx % GRID_SIZE;
              const y = Math.floor(idx / GRID_SIZE);

              const isBotHere = botPos.x === x && botPos.y === y;
              const isGemHere = GEM_POS.x === x && GEM_POS.y === y && !gemCollected;
              const isGoalHere = GOAL_POS.x === x && GOAL_POS.y === y;

              return (
                <div
                  key={idx}
                  className={`relative rounded-xl border flex items-center justify-center text-lg md:text-xl font-bold transition-all ${
                    isBotHere
                      ? 'bg-amber-300 dark:bg-amber-400 border-amber-500 shadow-md scale-105 z-10'
                      : isGoalHere
                      ? 'bg-rose-100 dark:bg-rose-950/60 border-rose-300'
                      : isGemHere
                      ? 'bg-sky-100 dark:bg-sky-950/60 border-sky-300'
                      : 'bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600'
                  }`}
                >
                  {isBotHere && (
                    <div className="flex flex-col items-center">
                      <span>🤖</span>
                      <span className="text-[10px] leading-none">{getDirArrow(botPos.direction)}</span>
                    </div>
                  )}
                  {!isBotHere && isGemHere && <span>💎</span>}
                  {!isBotHere && isGoalHere && <span>🚩</span>}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1">🤖 Start</span>
            <span className="flex items-center gap-1">💎 Gem</span>
            <span className="flex items-center gap-1">🚩 Target Flag</span>
          </div>
        </div>

        {/* Command Builder & Program Queue */}
        <div className="flex flex-col gap-4">
          {/* Action Palette */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-bold text-slate-500 uppercase mb-2">Command Blocks</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => addCommand('forward')}
                disabled={isRunning}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 text-sm active:scale-95 transition"
              >
                <span>⬆️ Forward</span>
              </button>
              <button
                onClick={() => addCommand('turn-left')}
                disabled={isRunning}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 text-sm active:scale-95 transition"
              >
                <span>↩️ Turn Left</span>
              </button>
              <button
                onClick={() => addCommand('turn-right')}
                disabled={isRunning}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 text-sm active:scale-95 transition"
              >
                <span>↪️ Turn Right</span>
              </button>
              <button
                onClick={() => addCommand('collect')}
                disabled={isRunning}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 text-sm active:scale-95 transition"
              >
                <span>💎 Collect Gem</span>
              </button>
            </div>
          </div>

          {/* Program Queue */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700 min-h-[140px]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Program Steps ({commands.length}/14)
              </span>
              <button
                onClick={clearCommands}
                disabled={isRunning || commands.length === 0}
                className="text-xs text-rose-500 hover:underline flex items-center gap-1 font-bold"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>

            {commands.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-6 text-center">
                Tap command blocks above to build your robot’s sequence.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {commands.map((cmd, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                  >
                    {idx + 1}. {cmd === 'forward' ? '⬆️ Step' : cmd === 'turn-left' ? '↩️ Left' : cmd === 'turn-right' ? '↪️ Right' : '💎 Gem'}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={executeProgram}
              disabled={isRunning || commands.length === 0}
              className="flex-1 py-3 px-6 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-95 shadow-md active:scale-95 transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>{isRunning ? 'Running Program...' : 'Run Code'}</span>
            </button>
            <button
              onClick={resetBot}
              disabled={isRunning}
              className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
              title="Reset Position"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
