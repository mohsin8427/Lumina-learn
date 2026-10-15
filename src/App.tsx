import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { StudentHome } from './components/student/StudentHome';
import { ParentDashboard } from './components/parent/ParentDashboard';
import { TeacherDashboard } from './components/instructor/TeacherDashboard';
import { AdminPortal } from './components/admin/AdminPortal';
import { MathGame } from './components/games/MathGame';
import { ReadingFluencyGame } from './components/games/ReadingFluencyGame';
import { TypingGame } from './components/games/TypingGame';
import { CodingGame } from './components/games/CodingGame';
import { ScienceLabGame } from './components/games/ScienceLabGame';
import { BadgeCabinet } from './components/rewards/BadgeCabinet';
import { CertificateModal } from './components/rewards/CertificateModal';
import { GroupStudySession } from './components/social/GroupStudySession';
import { LetterTracingGame } from './components/games/LetterTracingGame';
import { CompanionPetRoom } from './components/rewards/CompanionPetRoom';
import { DailyQuestBoard } from './components/rewards/DailyQuestBoard';
import { PrintableWorksheets } from './components/parent/PrintableWorksheets';
import { KidsRhymesRoom } from './components/rhymes/KidsRhymesRoom';
import { ScreenTimeOverlay } from './components/common/ScreenTimeOverlay';
import { NemotronTutor } from './components/ai/NemotronTutor';
import { ShieldCheck, Wifi, Clock, Heart } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    activeRole,
    activeGame,
    exitGame,
    currentView,
    setCurrentView,
  } = useApp();

  // If a game is currently playing, render game view
  if (activeGame) {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        {activeGame.subject === 'math' && <MathGame onBack={exitGame} />}
        {activeGame.subject === 'english' && <ReadingFluencyGame onBack={exitGame} />}
        {activeGame.subject === 'typing' && <TypingGame onBack={exitGame} />}
        {activeGame.subject === 'coding' && <CodingGame onBack={exitGame} />}
        {activeGame.subject === 'science' && <ScienceLabGame onBack={exitGame} />}
      </div>
    );
  }

  // If viewing Badges cabinet
  if (currentView === 'badges') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <BadgeCabinet onBack={() => setCurrentView('main')} />
      </div>
    );
  }

  // If viewing Group Study Session
  if (currentView === 'study-session') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <GroupStudySession onBack={() => setCurrentView('main')} />
      </div>
    );
  }

  // If viewing Letter Tracing Canvas
  if (currentView === 'tracing') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <LetterTracingGame onBack={() => setCurrentView('main')} />
      </div>
    );
  }

  // If viewing Companion Pet Sanctuary
  if (currentView === 'pet-room') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <CompanionPetRoom onBack={() => setCurrentView('main')} />
      </div>
    );
  }

  // If viewing Daily Quests
  if (currentView === 'quests') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <DailyQuestBoard onBack={() => setCurrentView('main')} />
      </div>
    );
  }

  // If viewing Printable Worksheets
  if (currentView === 'worksheets') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <PrintableWorksheets onBack={() => setCurrentView('main')} />
      </div>
    );
  }

  // If viewing Nursery Rhymes Sing-Along Room
  if (currentView === 'rhymes') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <KidsRhymesRoom onBack={() => setCurrentView('main')} />
      </div>
    );
  }

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      {activeRole === 'student' && <StudentHome />}
      {activeRole === 'parent' && <ParentDashboard />}
      {activeRole === 'instructor' && <TeacherDashboard />}
      {activeRole === 'admin' && <AdminPortal />}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-amber-200 selection:text-amber-900">
        <Header />

        <main className="flex-1 max-w-7xl w-full mx-auto">
          <MainAppContent />
        </main>

        {/* Global Floating Screen Time Banner (Learner role only) */}
        <ScreenTimeOverlay />

        {/* Global Certificate Modal */}
        <CertificateModalWrapper />

        {/* NVIDIA Nemotron AI Tutor Modal & Floating Widget */}
        <NemotronTutorWrapper />

        {/* Quiet Footer */}
        <footer className="mt-auto py-6 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 dark:text-slate-200 font-fun">
                LuminaLearn Academy
              </span>
              <span>·</span>
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                COPPA Certified Safe & Ad-Free
              </span>
            </div>

            <div className="flex items-center gap-4 text-[11px]">
              <span>AES Data Encryption at Rest & Transit</span>
              <span>·</span>
              <span>Offline Ready Architecture</span>
              <span>·</span>
              <span>WebAuthn Biometric Enclave</span>
            </div>
          </div>
        </footer>
      </div>
    </AppProvider>
  );
}

// Helper wrapper to access context certificate
const CertificateModalWrapper: React.FC = () => {
  const { activeCertificate, setActiveCertificate } = useApp();
  return (
    <CertificateModal
      certificate={activeCertificate}
      onClose={() => setActiveCertificate(null)}
    />
  );
};

// Helper wrapper for NVIDIA Nemotron AI Tutor
const NemotronTutorWrapper: React.FC = () => {
  const { isAiTutorOpen, setIsAiTutorOpen, openAiTutor, activeRole } = useApp();

  return (
    <>
      <NemotronTutor
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
      />

      {/* Floating interactive launcher button */}
      {!isAiTutorOpen && activeRole === 'student' && (
        <button
          onClick={openAiTutor}
          title="Ask Nemo (NVIDIA Nemotron AI Tutor)"
          className="fixed bottom-6 right-6 z-40 p-3 sm:px-4 sm:py-3 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-500 to-indigo-600 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border-2 border-white/60 dark:border-slate-800 cursor-pointer group"
        >
          <span className="text-xl sm:text-2xl filter drop-shadow-xs">🦉</span>
          <span className="hidden sm:inline font-extrabold text-xs font-fun tracking-wide pr-1">
            Ask Nemo AI
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping absolute top-1 right-1" />
        </button>
      )}
    </>
  );
};

