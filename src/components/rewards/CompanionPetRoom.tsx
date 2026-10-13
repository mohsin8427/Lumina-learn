import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CompanionPet } from '../../types';
import { sounds } from '../../utils/audio';
import { Heart, Sparkles, Trophy, ArrowLeft, Utensils, Smile, Crown, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CompanionPetRoomProps {
  onBack: () => void;
}

const AVAILABLE_PETS: CompanionPet[] = [
  {
    id: 'pet-dragon',
    name: 'Sparky',
    species: 'dragon',
    avatar: '🐉',
    level: 3,
    happiness: 85,
    hunger: 40,
    accessory: 'crown',
  },
  {
    id: 'pet-pup',
    name: 'Comet',
    species: 'pup',
    avatar: '🐶',
    level: 2,
    happiness: 90,
    hunger: 20,
    accessory: 'glasses',
  },
  {
    id: 'pet-owl',
    name: 'Archie',
    species: 'owl',
    avatar: '🦉',
    level: 4,
    happiness: 95,
    hunger: 50,
    accessory: 'wizard-hat',
  },
];

const ACCESSORIES = [
  { id: 'crown', name: 'Golden Crown', icon: '👑', cost: 30 },
  { id: 'wizard-hat', name: 'Wizard Hat', icon: '🧙', cost: 25 },
  { id: 'glasses', name: 'Smart Glasses', icon: '👓', cost: 15 },
  { id: 'astronaut', name: 'Astro Helmet', icon: '🚀', cost: 40 },
];

export const CompanionPetRoom: React.FC<CompanionPetRoomProps> = ({ onBack }) => {
  const { activeStudent, updateStudent, readAloud } = useApp();

  const [pets, setPets] = useState<CompanionPet[]>(AVAILABLE_PETS);
  const [selectedPetId, setSelectedPetId] = useState<string>(AVAILABLE_PETS[0].id);
  const [petActionMsg, setPetActionMsg] = useState<string | null>(null);

  const activePet = pets.find((p) => p.id === selectedPetId) || pets[0];

  const handleFeedPet = () => {
    if (activeStudent.stars < 10) {
      sounds.playGentleBoing();
      setPetActionMsg('Need at least 10 Stars to buy yummy berry treats!');
      return;
    }

    sounds.playStarChime();
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.7 },
    });

    updateStudent({ stars: activeStudent.stars - 10 });

    setPets((prev) =>
      prev.map((p) => {
        if (p.id === activePet.id) {
          const newHappiness = Math.min(100, p.happiness + 15);
          const newHunger = Math.max(0, p.hunger - 30);
          return {
            ...p,
            happiness: newHappiness,
            hunger: newHunger,
            level: newHappiness === 100 ? p.level + 1 : p.level,
          };
        }
        return p;
      })
    );

    setPetActionMsg(`Yum! ${activePet.name} loved the treat! (+15 Happiness)`);
    readAloud(`${activePet.name} is so happy and full!`);
    setTimeout(() => setPetActionMsg(null), 3000);
  };

  const handlePetPet = () => {
    sounds.playPop();
    setPets((prev) =>
      prev.map((p) => (p.id === activePet.id ? { ...p, happiness: Math.min(100, p.happiness + 5) } : p))
    );
    setPetActionMsg(`${activePet.name} cuddles close to you! ❤️`);
    setTimeout(() => setPetActionMsg(null), 2500);
  };

  const handleEquipAccessory = (accId: string, cost: number) => {
    if (activeStudent.stars < cost) {
      sounds.playGentleBoing();
      setPetActionMsg(`Need ${cost} Stars to equip this accessory!`);
      return;
    }

    sounds.playCelebration();
    updateStudent({ stars: activeStudent.stars - cost });

    setPets((prev) =>
      prev.map((p) => (p.id === activePet.id ? { ...p, accessory: accId } : p))
    );

    setPetActionMsg(`Equipped ${accId} on ${activePet.name}!`);
    setTimeout(() => setPetActionMsg(null), 2500);
  };

  const getAccessorySymbol = (acc: string) => {
    switch (acc) {
      case 'crown':
        return '👑';
      case 'wizard-hat':
        return '🧙';
      case 'glasses':
        return '👓';
      case 'astronaut':
        return '🚀';
      default:
        return '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hub</span>
        </button>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300 font-bold text-xs">
          <Sparkles className="w-4 h-4" />
          <span>Your Balance: {activeStudent.stars} Stars</span>
        </div>
      </div>

      <div className="my-4 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-fun">
          🐾 Lumina Learning Companion Mascot Sanctuary
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Nurture your study pet with stars earned from reading, typing, and math quests!
        </p>
      </div>

      {/* Pet Selector Bar */}
      <div className="flex justify-center gap-3 mb-6">
        {pets.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              sounds.playPop();
              setSelectedPetId(p.id);
            }}
            className={`p-3 rounded-2xl border-2 flex items-center gap-2 transition ${
              p.id === activePet.id
                ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 shadow-sm scale-105'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
            }`}
          >
            <span className="text-2xl">{p.avatar}</span>
            <div className="text-left text-xs">
              <div className="font-bold text-slate-900 dark:text-white">{p.name}</div>
              <div className="text-slate-400">Level {p.level}</div>
            </div>
          </button>
        ))}
      </div>

      {petActionMsg && (
        <div className="mb-4 p-3 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 text-center font-bold text-xs border border-amber-300 animate-soft-bounce">
          {petActionMsg}
        </div>
      )}

      {/* Central Mascot Habitat */}
      <div className="relative p-8 rounded-3xl bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 border-2 border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center min-h-[300px] overflow-hidden">
        {/* Equipped Accessory Overlay */}
        <div className="relative flex flex-col items-center">
          <div className="text-4xl absolute -top-8 animate-bounce">
            {getAccessorySymbol(activePet.accessory)}
          </div>
          <div className="text-8xl md:text-9xl transition-transform transform hover:scale-110 select-none cursor-pointer">
            {activePet.avatar}
          </div>
          <div className="mt-2 text-xl font-black text-slate-900 dark:text-white font-fun">
            {activePet.name} · Level {activePet.level}
          </div>
        </div>

        {/* Meters */}
        <div className="w-full max-w-sm mt-6 grid grid-cols-2 gap-4">
          <div className="bg-white/90 dark:bg-slate-800/90 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                Happiness
              </span>
              <span>{activePet.happiness}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                style={{ width: `${activePet.happiness}%` }}
                className="h-full bg-rose-500 rounded-full"
              />
            </div>
          </div>

          <div className="bg-white/90 dark:bg-slate-800/90 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
              <span className="flex items-center gap-1">
                <Utensils className="w-3.5 h-3.5 text-amber-500" />
                Tummy Full
              </span>
              <span>{100 - activePet.hunger}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                style={{ width: `${100 - activePet.hunger}%` }}
                className="h-full bg-amber-500 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Pet Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleFeedPet}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold text-xs shadow-md active:scale-95 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Utensils className="w-4 h-4" />
            <span>Feed Berry Treat (-10 ⭐)</span>
          </button>

          <button
            onClick={handlePetPet}
            className="px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs shadow-sm hover:bg-slate-50 active:scale-95 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Smile className="w-4 h-4 text-rose-500" />
            <span>Pet & Cheer Up</span>
          </button>
        </div>
      </div>

      {/* Wardrobe Accessories Shelf */}
      <div className="mt-6 p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white font-fun flex items-center gap-2 mb-3">
          <Crown className="w-4 h-4 text-amber-500" />
          <span>Star Wardrobe & Accessories</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ACCESSORIES.map((acc) => (
            <button
              key={acc.id}
              onClick={() => handleEquipAccessory(acc.id, acc.cost)}
              className={`p-3 rounded-2xl border flex flex-col items-center text-center transition ${
                activePet.accessory === acc.id
                  ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 font-bold'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <span className="text-3xl mb-1">{acc.icon}</span>
              <span className="text-xs font-bold text-slate-900 dark:text-white">{acc.name}</span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">
                {activePet.accessory === acc.id ? 'Equipped' : `${acc.cost} Stars`}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
