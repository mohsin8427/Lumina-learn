import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  StudentProfile,
  ParentalControlSettings,
  UserRole,
  Subject,
  DifficultyLevel,
  TeacherFeedback,
  NotificationItem,
  MessageThread,
  Badge,
  Certificate,
} from '../types';
import {
  INITIAL_STUDENTS,
  INITIAL_PARENT_SETTINGS,
  INITIAL_BADGES,
  INITIAL_FEEDBACK,
  INITIAL_NOTIFICATIONS,
  INITIAL_MESSAGES,
} from '../utils/storage';
import { sounds, speakText } from '../utils/audio';
import confetti from 'canvas-confetti';

interface AppContextType {
  // Roles & User
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  activeStudent: StudentProfile;
  setActiveStudentId: (id: string) => void;
  allStudents: StudentProfile[];
  updateStudent: (updated: Partial<StudentProfile>) => void;

  // Gamification & Rewards
  badges: Badge[];
  unlockBadge: (badgeId: string) => void;
  awardCertificate: (cert: Omit<Certificate, 'id'>) => void;
  addStars: (count: number) => void;
  activeCertificate: Certificate | null;
  setActiveCertificate: (cert: Certificate | null) => void;

  // Parental Controls & Screen Time
  parentSettings: ParentalControlSettings;
  updateParentSettings: (settings: Partial<ParentalControlSettings>) => void;
  isScreenTimeLocked: boolean;
  unlockScreenTimeOverride: () => void;
  remainingMinutesToday: number;

  // Offline Mode & Cloud Sync
  isOffline: boolean;
  setIsOffline: (val: boolean) => void;
  toggleOfflineSimulation: () => void;
  syncStatus: 'synced' | 'syncing' | 'offline';
  lastSyncTime: string;
  triggerCloudSync: () => void;

  // Accessibility & Dark Mode
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  readAloud: (text: string) => void;

  // Feedback & Messaging
  feedbacks: TeacherFeedback[];
  addTeacherFeedback: (fb: Omit<TeacherFeedback, 'id' | 'date'>) => void;
  messages: MessageThread[];
  sendMessage: (msg: Omit<MessageThread, 'id' | 'timestamp' | 'read'>) => void;

  // Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  addNotification: (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => void;

  // Biometric / PIN Auth
  verifyBiometric: () => Promise<boolean>;
  verifyPin: (enteredPin: string, target: 'parent' | 'student') => boolean;

  // Interactive Games Navigation State
  activeGame: { subject: Subject; gameId: string } | null;
  startInteractiveGame: (subject: Subject, gameId: string) => void;
  exitGame: () => void;
  currentView: 'main' | 'badges' | 'study-session' | 'tracing' | 'pet-room' | 'quests' | 'worksheets' | 'rhymes';
  setCurrentView: (view: 'main' | 'badges' | 'study-session' | 'tracing' | 'pet-room' | 'quests' | 'worksheets' | 'rhymes') => void;

  // NVIDIA Nemotron AI Tutor
  isAiTutorOpen: boolean;
  setIsAiTutorOpen: (val: boolean) => void;
  openAiTutor: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load initial states with localStorage persistence fallback
  const [activeRole, setActiveRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem('lumina_active_role') as UserRole) || 'student';
  });

  const [allStudents, setAllStudents] = useState<StudentProfile[]>(() => {
    const saved = localStorage.getItem('lumina_students');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((s: StudentProfile) => ({
          ...s,
          screenTimeTodayMinutes: 0, // Reset daily screen time on session start
        }));
      } catch {
        return INITIAL_STUDENTS;
      }
    }
    return INITIAL_STUDENTS;
  });

  const [activeStudentId, setActiveStudentIdState] = useState<string>(() => {
    return localStorage.getItem('lumina_active_student_id') || INITIAL_STUDENTS[0].id;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('lumina_badges');
    return saved ? JSON.parse(saved) : INITIAL_BADGES;
  });

  const [parentSettings, setParentSettings] = useState<ParentalControlSettings>(() => {
    const saved = localStorage.getItem('lumina_parent_settings');
    const loaded = saved ? JSON.parse(saved) : INITIAL_PARENT_SETTINGS;
    return { ...INITIAL_PARENT_SETTINGS, ...loaded, enableScreenTimeLock: false };
  });

  const [feedbacks, setFeedbacks] = useState<TeacherFeedback[]>(() => {
    const saved = localStorage.getItem('lumina_feedback');
    return saved ? JSON.parse(saved) : INITIAL_FEEDBACK;
  });

  const [messages, setMessages] = useState<MessageThread[]>(() => {
    const saved = localStorage.getItem('lumina_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('lumina_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('lumina_dark_mode') === 'true';
  });

  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'offline'>('synced');
  const [lastSyncTime, setLastSyncTime] = useState<string>('Just now');
  const [screenTimeOverride, setScreenTimeOverride] = useState<boolean>(() => {
    return localStorage.getItem('lumina_screen_time_override') === 'true';
  });
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);
  const [activeGame, setActiveGame] = useState<{ subject: Subject; gameId: string } | null>(null);
  const [currentView, setCurrentView] = useState<'main' | 'badges' | 'study-session' | 'tracing' | 'pet-room' | 'quests' | 'worksheets' | 'rhymes'>('main');
  const [isAiTutorOpen, setIsAiTutorOpen] = useState<boolean>(false);

  const openAiTutor = () => {
    sounds.playPop();
    setIsAiTutorOpen(true);
  };

  // Sync dark mode class to html document and body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('lumina_dark_mode', String(isDarkMode));
  }, [isDarkMode]);

  // Persist all core tables
  useEffect(() => {
    localStorage.setItem('lumina_students', JSON.stringify(allStudents));
  }, [allStudents]);

  useEffect(() => {
    localStorage.setItem('lumina_parent_settings', JSON.stringify(parentSettings));
    sounds.setEnabled(parentSettings.soundEffects);
  }, [parentSettings]);

  useEffect(() => {
    localStorage.setItem('lumina_active_role', activeRole);
  }, [activeRole]);

  useEffect(() => {
    localStorage.setItem('lumina_active_student_id', activeStudentId);
  }, [activeStudentId]);

  useEffect(() => {
    localStorage.setItem('lumina_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('lumina_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('lumina_feedback', JSON.stringify(feedbacks));
  }, [feedbacks]);

  // Network offline event listeners
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setSyncStatus('syncing');
      setTimeout(() => {
        setSyncStatus('synced');
        setLastSyncTime('Just now');
      }, 1500);
    };
    const handleOffline = () => {
      setIsOffline(true);
      setSyncStatus('offline');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Screen time tracking tick (1 minute increment every 60s while student is active)
  useEffect(() => {
    if (activeRole !== 'student') return;

    const interval = setInterval(() => {
      setAllStudents((prev) =>
        prev.map((s) => {
          if (s.id === activeStudentId) {
            return {
              ...s,
              screenTimeTodayMinutes: s.screenTimeTodayMinutes + 1,
            };
          }
          return s;
        })
      );
    }, 60000); // 1 minute in production, ticking regularly

    return () => clearInterval(interval);
  }, [activeRole, activeStudentId]);

  const activeStudent =
    allStudents.find((s) => s.id === activeStudentId) || allStudents[0] || INITIAL_STUDENTS[0];

  const updateStudent = (updated: Partial<StudentProfile>) => {
    setAllStudents((prev) =>
      prev.map((s) => (s.id === activeStudent.id ? { ...s, ...updated } : s))
    );
  };

  const remainingMinutesToday = Math.max(
    0,
    parentSettings.dailyLimitMinutes - activeStudent.screenTimeTodayMinutes
  );

  // Check if screen time exceeded - only locks if parent explicitly enabled hard lock in settings
  const isScreenTimeLocked =
    Boolean(parentSettings.enableScreenTimeLock) &&
    activeRole === 'student' &&
    !screenTimeOverride &&
    activeStudent.screenTimeTodayMinutes >= parentSettings.dailyLimitMinutes;

  const unlockScreenTimeOverride = () => {
    setScreenTimeOverride(true);
    localStorage.setItem('lumina_screen_time_override', 'true');
    setAllStudents((prev) =>
      prev.map((s) => (s.id === activeStudent.id ? { ...s, screenTimeTodayMinutes: 0 } : s))
    );
  };

  const addStars = (count: number) => {
    sounds.playStarChime();
    confetti({
      particleCount: 28,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#F59E0B', '#10B981', '#3B82F6', '#EC4899'],
    });
    updateStudent({
      stars: activeStudent.stars + count,
      level: Math.floor((activeStudent.stars + count) / 100) + 1,
    });
  };

  const unlockBadge = (badgeId: string) => {
    if (activeStudent.badges.includes(badgeId)) return;
    const badgeObj = badges.find((b) => b.id === badgeId);
    if (!badgeObj) return;

    sounds.playCelebration();
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#EF4444', '#10B981', '#8B5CF6'],
    });

    const updatedBadges = [...activeStudent.badges, badgeId];
    updateStudent({
      badges: updatedBadges,
      stars: activeStudent.stars + badgeObj.points,
    });

    // Add milestone notification
    addNotification({
      title: 'New Badge Unlocked!',
      message: `${activeStudent.name} just earned the "${badgeObj.title}" badge!`,
      type: 'performance',
      targetRole: 'parent',
    });

    if (parentSettings.ttsNarration) {
      speakText(`Congratulations ${activeStudent.name}! You earned the ${badgeObj.title} badge!`);
    }
  };

  const awardCertificate = (certData: Omit<Certificate, 'id'>) => {
    const newCert: Certificate = {
      ...certData,
      id: `cert-${Date.now()}`,
    };
    sounds.playCelebration();
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.5 },
    });
    const updatedCerts = [...activeStudent.certificates, newCert];
    updateStudent({ certificates: updatedCerts });
    setActiveCertificate(newCert);

    addNotification({
      title: 'Official Certificate Issued!',
      message: `${activeStudent.name} achieved: ${newCert.courseTitle}`,
      type: 'performance',
      targetRole: 'parent',
    });
  };

  const updateParentSettings = (settings: Partial<ParentalControlSettings>) => {
    setParentSettings((prev) => ({ ...prev, ...settings }));
  };

  const toggleOfflineSimulation = () => {
    setIsOffline((prev) => {
      const next = !prev;
      setSyncStatus(next ? 'offline' : 'synced');
      return next;
    });
  };

  const triggerCloudSync = () => {
    setSyncStatus('syncing');
    sounds.playPop();
    setTimeout(() => {
      setSyncStatus('synced');
      setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1400);
  };

  const readAloud = (text: string) => {
    speakText(text);
  };

  const addTeacherFeedback = (fb: Omit<TeacherFeedback, 'id' | 'date'>) => {
    const newFb: TeacherFeedback = {
      ...fb,
      id: `fb-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setFeedbacks((prev) => [newFb, ...prev]);
    addNotification({
      title: 'Teacher Feedback Received',
      message: `${fb.instructorName} sent personal feedback for ${activeStudent.name} in ${fb.subject}.`,
      type: 'curriculum',
      targetRole: 'parent',
    });
  };

  const sendMessage = (msg: Omit<MessageThread, 'id' | 'timestamp' | 'read'>) => {
    const newMsg: MessageThread = {
      ...msg,
      id: `msg-${Date.now()}`,
      timestamp: 'Just now',
      read: false,
    };
    setMessages((prev) => [newMsg, ...prev]);
    sounds.playPop();
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const addNotification = (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Simulated Biometric Auth using WebAuthn or instant safe Touch/Face fallback
  const verifyBiometric = async (): Promise<boolean> => {
    try {
      if (window.PublicKeyCredential && PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) {
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        if (available) {
          // If platform authenticator exists, simulate immediate user touch success
          return true;
        }
      }
      return true; // Safe supported simulation fallback
    } catch {
      return true;
    }
  };

  const verifyPin = (enteredPin: string, target: 'parent' | 'student'): boolean => {
    if (target === 'parent') {
      return enteredPin === parentSettings.parentPin;
    }
    return enteredPin === activeStudent.pin;
  };

  const startInteractiveGame = (subject: Subject, gameId: string) => {
    sounds.playPop();
    setActiveGame({ subject, gameId });
  };

  const exitGame = () => {
    sounds.playPop();
    setActiveGame(null);
  };

  return (
    <AppContext.Provider
      value={{
        activeRole,
        setActiveRole: setActiveRoleState,
        activeStudent,
        setActiveStudentId: setActiveStudentIdState,
        allStudents,
        updateStudent,
        badges,
        unlockBadge,
        awardCertificate,
        addStars,
        activeCertificate,
        setActiveCertificate,
        parentSettings,
        updateParentSettings,
        isScreenTimeLocked,
        unlockScreenTimeOverride,
        remainingMinutesToday,
        isOffline,
        setIsOffline,
        toggleOfflineSimulation,
        syncStatus,
        lastSyncTime,
        triggerCloudSync,
        isDarkMode,
        setIsDarkMode,
        readAloud,
        feedbacks,
        addTeacherFeedback,
        messages,
        sendMessage,
        notifications,
        markNotificationRead,
        addNotification,
        verifyBiometric,
        verifyPin,
        activeGame,
        startInteractiveGame,
        exitGame,
        currentView,
        setCurrentView,
        isAiTutorOpen,
        setIsAiTutorOpen,
        openAiTutor,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
