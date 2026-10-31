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
import { StudentLoginPage } from './components/auth/StudentLoginPage';
import { ParentLoginPage } from './components/auth/ParentLoginPage';
import { StaffLoginPage } from './components/auth/StaffLoginPage';
import { PortalSelectPage } from './components/auth/PortalSelectPage';
import { ShieldCheck, Wifi, Clock, Heart } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    activeRole,
    activeGame,
    exitGame,
    currentView,
    setCurrentView,
    currentPath,
    navigate,
    currentUser,
    isAuthLoading,
  } = useApp();

  // 0. Smooth loading splash while session is verifying
  if (isAuthLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 animate-fadeIn">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center text-white text-2xl shadow-md animate-pulse mb-3">
          ✨
        </div>
        <div className="text-sm font-extrabold text-slate-700 dark:text-slate-300 font-fun">
          Loading LuminaLearn Academy...
        </div>
      </div>
    );
  }

  // 1. Dedicated Student Login View
  if (currentPath === '/login/student') {
    return (
      <StudentLoginPage
        onBack={() => navigate('/')}
        onSuccess={() => navigate('/student')}
      />
    );
  }

  // 2. Dedicated Parent Login View
  if (currentPath === '/login/parent') {
    return (
      <ParentLoginPage
        onBack={() => navigate('/')}
        onSuccess={() => navigate('/parent')}
      />
    );
  }

  // 3. Dedicated Faculty & Staff Login View
  if (currentPath === '/login') {
    return (
      <StaffLoginPage
        onBack={() => navigate('/')}
        onSuccess={(role) => navigate(role === 'admin' ? '/admin' : '/teacher')}
      />
    );
  }

  // 4. Unauthenticated Access Protection & Portal Selection Hub
  if (!currentUser) {
    if (currentPath === '/student') {
      return (
        <StudentLoginPage
          onBack={() => navigate('/')}
          onSuccess={() => navigate('/student')}
        />
      );
    }
    if (currentPath === '/parent') {
      return (
        <ParentLoginPage
          onBack={() => navigate('/')}
          onSuccess={() => navigate('/parent')}
        />
      );
    }
    if (currentPath === '/teacher' || currentPath === '/admin') {
      return (
        <StaffLoginPage
          onBack={() => navigate('/')}
          onSuccess={(role) => navigate(role === 'admin' ? '/admin' : '/teacher')}
        />
      );
    }
    return (
      <PortalSelectPage
        onSelectStudent={() => navigate('/login/student')}
        onSelectParent={() => navigate('/login/parent')}
        onSelectTeacher={() => navigate('/login')}
        onSelectAdmin={() => navigate('/login')}
      />
    );
  }

  // 4. Authenticated Student Portal (Authoritative: currentUser.role === 'student')
  if (currentUser.role === 'student') {
    // 4.1 Interactive Educational Games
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

    // 4.2 Student Overlays (Badges, quests, pet room, rhymes, worksheets, study session)
    if (currentView === 'badges') {
      return (
        <div className="py-6 px-4 sm:px-6 lg:px-8">
          <BadgeCabinet onBack={() => setCurrentView('main')} />
        </div>
      );
    }
    if (currentView === 'study-session') {
      return (
        <div className="py-6 px-4 sm:px-6 lg:px-8">
          <GroupStudySession onBack={() => setCurrentView('main')} />
        </div>
      );
    }
    if (currentView === 'tracing') {
      return (
        <div className="py-6 px-4 sm:px-6 lg:px-8">
          <LetterTracingGame onBack={() => setCurrentView('main')} />
        </div>
      );
    }
    if (currentView === 'pet-room') {
      return (
        <div className="py-6 px-4 sm:px-6 lg:px-8">
          <CompanionPetRoom onBack={() => setCurrentView('main')} />
        </div>
      );
    }
    if (currentView === 'quests') {
      return (
        <div className="py-6 px-4 sm:px-6 lg:px-8">
          <DailyQuestBoard onBack={() => setCurrentView('main')} />
        </div>
      );
    }
    if (currentView === 'worksheets') {
      return (
        <div className="py-6 px-4 sm:px-6 lg:px-8">
          <PrintableWorksheets onBack={() => setCurrentView('main')} />
        </div>
      );
    }
    if (currentView === 'rhymes') {
      return (
        <div className="py-6 px-4 sm:px-6 lg:px-8">
          <KidsRhymesRoom onBack={() => setCurrentView('main')} />
        </div>
      );
    }

    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <StudentHome />
      </div>
    );
  }

  // 5. Authenticated Parent Portal (Authoritative: currentUser.role === 'parent')
  if (currentUser.role === 'parent') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <ParentDashboard />
      </div>
    );
  }

  // 6. Authenticated Faculty Portal (Authoritative: currentUser.role === 'instructor')
  if (currentUser.role === 'instructor') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <TeacherDashboard />
      </div>
    );
  }

  // 7. Authenticated Administrator Portal (Authoritative: currentUser.role === 'admin')
  if (currentUser.role === 'admin') {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <AdminPortal />
      </div>
    );
  }

  // Fallback default
  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <StudentHome />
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

        {/* Global Floating Overlays (Scoped strictly to authenticated student on /student) */}
        <StudentOverlays />

        {/* Global Certificate Modal */}
        <CertificateModalWrapper />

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
                COPPA-Compliant Architecture · Ad-Free Learning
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

// Student Overlays: Rendered only for authenticated student in student portal
const StudentOverlays: React.FC = () => {
  const { currentUser, currentPath } = useApp();
  const isStudentPortal = currentUser?.role === 'student' && currentPath === '/student';

  if (!isStudentPortal) return null;

  return (
    <>
      <ScreenTimeOverlay />
      <NemotronTutorWrapper />
    </>
  );
};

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
  const { isAiTutorOpen, setIsAiTutorOpen, openAiTutor, aiTutorContext } = useApp();

  return (
    <>
      <NemotronTutor
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        initialSubject={aiTutorContext?.subject}
        initialChapterTitle={aiTutorContext?.chapterTitle}
        initialLessonTitle={aiTutorContext?.lessonTitle}
        initialLearningObjectives={aiTutorContext?.learningObjectives}
        initialMasteryScore={aiTutorContext?.masteryScore}
      />

      {/* Floating interactive launcher button */}
      {!isAiTutorOpen && (
        <button
          onClick={() => openAiTutor()}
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

