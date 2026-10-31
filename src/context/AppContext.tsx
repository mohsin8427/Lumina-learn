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
  ActivityAttemptRecord,
  TopicMasteryRecord,
  ActivityRecommendation,
} from '../types';
import {
  INITIAL_STUDENTS,
  INITIAL_PARENT_SETTINGS,
  INITIAL_BADGES,
  INITIAL_FEEDBACK,
  INITIAL_NOTIFICATIONS,
  INITIAL_MESSAGES,
} from '../utils/storage';
import {
  adaptiveLearningEngine,
  INITIAL_ACTIVITY_RECORDS,
} from '../services/adaptiveLearning';
import { sounds, speakText } from '../utils/audio';
import confetti from 'canvas-confetti';

export interface AiTutorLaunchContext {
  subject?: string;
  chapterTitle?: string;
  lessonTitle?: string;
  learningObjectives?: string[];
  masteryScore?: number;
}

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
  openAiTutor: (context?: AiTutorLaunchContext) => void;
  aiTutorContext: AiTutorLaunchContext | null;
  setAiTutorContext: (context: AiTutorLaunchContext | null) => void;

  // Adaptive Learning & Student Progress Tracking
  activityRecords: ActivityAttemptRecord[];
  recordActivityAttempt: (attempt: Omit<ActivityAttemptRecord, 'id' | 'timestamp' | 'isDemoData'>) => Promise<void>;
  getTopicMasteries: (studentId?: string) => TopicMasteryRecord[];
  getRecommendations: (subjectFilter?: Subject) => ActivityRecommendation[];
  resetStudentProgress: (studentId: string) => void;

  // Routing & Portals
  currentPath: string;
  navigate: (path: string) => void;
  isAuthLoading: boolean;

  // Production Authentication & CSRF
  currentUser: {
    id: string;
    username: string;
    name: string;
    role: UserRole;
    email?: string;
    studentId?: string;
    assignedClasses?: any[];
    linkedChildren?: any[];
    studentProfile?: any;
  } | null;
  login: (credentials: { username: string; password?: string; pin?: string; studentId?: string }) => Promise<boolean>;
  logout: () => Promise<void>;
  register: (data: { username: string; password: string; name: string; role?: string; email?: string }) => Promise<boolean>;
  csrfToken: string | null;
  authFetch: (url: string, init?: RequestInit) => Promise<Response>;
  refreshSession: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function resolveAuthorizedPath(
  requestedPath: string,
  user: { role: string; [key: string]: any } | null
): string {
  // 1. Authenticated User Guards
  if (user) {
    if (user.role === 'student') {
      // Students are strictly confined to /student; blocked from parent, faculty, or login pages
      if (
        requestedPath === '/' ||
        requestedPath === '/login' ||
        requestedPath.startsWith('/login/') ||
        requestedPath === '/parent' ||
        requestedPath === '/teacher' ||
        requestedPath === '/admin'
      ) {
        return '/student';
      }
      return requestedPath;
    }

    if (user.role === 'parent') {
      // Parents are strictly confined to /parent; blocked from student, faculty, or login pages
      if (
        requestedPath === '/' ||
        requestedPath === '/login' ||
        requestedPath.startsWith('/login/') ||
        requestedPath === '/student' ||
        requestedPath === '/teacher' ||
        requestedPath === '/admin'
      ) {
        return '/parent';
      }
      return requestedPath;
    }

    if (user.role === 'instructor') {
      if (
        requestedPath === '/' ||
        requestedPath === '/login' ||
        requestedPath.startsWith('/login/') ||
        requestedPath === '/student' ||
        requestedPath === '/parent'
      ) {
        return '/teacher';
      }
      return requestedPath;
    }

    if (user.role === 'admin') {
      if (
        requestedPath === '/' ||
        requestedPath === '/login' ||
        requestedPath.startsWith('/login/')
      ) {
        return '/admin';
      }
      return requestedPath;
    }
  }

  // 2. Unauthenticated User Guards
  if (!user) {
    if (requestedPath === '/student') {
      return '/login/student';
    }
    if (requestedPath === '/parent') {
      return '/login/parent';
    }
    if (requestedPath === '/teacher' || requestedPath === '/admin') {
      return '/login';
    }
  }

  return requestedPath;
}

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
        const existingIds = new Set(parsed.map((s: StudentProfile) => s.id));
        const missingInitial = INITIAL_STUDENTS.filter((s) => !existingIds.has(s.id));
        return [
          ...parsed.map((s: StudentProfile) => ({
            ...s,
            screenTimeTodayMinutes: 0, // Reset daily screen time on session start
          })),
          ...missingInitial,
        ];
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
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const [csrfToken, setCsrfToken] = useState<string | null>(null);

  const [currentUser, setCurrentUser] = useState<{
    id: string;
    username: string;
    name: string;
    role: UserRole;
    email?: string;
    studentId?: string;
  } | null>(null);

  const getCsrfToken = (): string => {
    if (csrfToken) return csrfToken;
    if (typeof document !== 'undefined') {
      const match = document.cookie.match(/lumina_csrf=([^;]+)/);
      if (match) return match[1];
    }
    return '';
  };

  const authFetch = async (url: string, init?: RequestInit): Promise<Response> => {
    const options: RequestInit = init ? { ...init } : {};
    options.credentials = 'include';
    const method = (options.method || 'GET').toUpperCase();
    if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(method)) {
      const headers = new Headers(options.headers || {});
      const token = getCsrfToken();
      if (token && !headers.has('x-csrf-token')) {
        headers.set('x-csrf-token', token);
      }
      options.headers = headers;
    }
    return fetch(url, options);
  };

  const navigate = (path: string) => {
    const authorized = resolveAuthorizedPath(path, currentUser);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== authorized) {
        window.history.pushState({}, '', authorized);
      }
      setCurrentPath(authorized);
      window.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const raw = window.location.pathname || '/';
      const authorized = resolveAuthorizedPath(raw, currentUser);
      if (authorized !== raw && typeof window !== 'undefined') {
        window.history.replaceState({}, '', authorized);
      }
      setCurrentPath(authorized);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentUser]);

  // Initialize session and verify cookie state from server
  const initSession = async () => {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.user) {
          setCurrentUser(data.user);
          setActiveRoleState(data.user.role as UserRole);
          if (data.csrfToken) {
            setCsrfToken(data.csrfToken);
          }
          if (data.user.role === 'student' && (data.user.studentProfile?.id || data.user.studentId)) {
            setActiveStudentIdState(data.user.studentProfile?.id || data.user.studentId);
          }

          const current = window.location.pathname || '/';
          const target = resolveAuthorizedPath(current, data.user);
          if (typeof window !== 'undefined' && window.location.pathname !== target) {
            window.history.replaceState({}, '', target);
          }
          setCurrentPath(target);
          setIsAuthLoading(false);
          return;
        }
      }
    } catch {
      // Degraded/offline fallback
    }

    // If unauthenticated, redirect protected paths
    const current = window.location.pathname || '/';
    const target = resolveAuthorizedPath(current, null);
    if (typeof window !== 'undefined' && window.location.pathname !== target) {
      window.history.replaceState({}, '', target);
    }
    setCurrentPath(target);
    setIsAuthLoading(false);
  };

  useEffect(() => {
    initSession();
  }, []);

  // Activity Attempts & Student Learning Progress Records
  const [activityRecords, setActivityRecords] = useState<ActivityAttemptRecord[]>(() => {
    const saved = localStorage.getItem('lumina_activity_records');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_ACTIVITY_RECORDS;
      }
    }
    return INITIAL_ACTIVITY_RECORDS;
  });

  const [aiTutorContext, setAiTutorContext] = useState<AiTutorLaunchContext | null>(null);

  const openAiTutor = (options?: AiTutorLaunchContext) => {
    sounds.playPop();
    if (options) {
      setAiTutorContext(options);
    }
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
    if (currentUser?.role !== 'student') return;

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
  }, [currentUser, activeStudentId]);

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
    currentUser?.role === 'student' &&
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

  // Record verified activity attempt and deterministically update student mastery
  const recordActivityAttempt = async (
    attemptData: Omit<ActivityAttemptRecord, 'id' | 'timestamp' | 'isDemoData'>
  ) => {
    const newRecord: ActivityAttemptRecord = {
      ...attemptData,
      id: `attempt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      isDemoData: false, // Live real activity recorded by student!
    };

    const updatedRecords = [...activityRecords, newRecord];
    setActivityRecords(updatedRecords);
    try {
      localStorage.setItem('lumina_activity_records', JSON.stringify(updatedRecords));
    } catch (err) {
      console.warn('Failed to persist learning records:', err);
    }

    // Deterministically recalculate student mastery
    const summary = adaptiveLearningEngine.getStudentMasterySummary(
      attemptData.studentId,
      attemptData.gradeLevel,
      updatedRecords
    );

    updateStudent({
      subjectMastery: summary.subjectMasteryScores,
      adaptiveDifficulty: summary.adaptiveDifficulties,
    });

    // Send to backend database if online
    if (!isOffline) {
      try {
        const res = await fetch('/api/progress/attempt', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-user-role': currentUser?.role || 'student',
            'x-student-id': currentUser?.studentId || activeStudent.id,
          },
          credentials: 'include',
          body: JSON.stringify(newRecord),
        });
        if (res.ok) {
          const resData = await res.json();
          if (resData.success && resData.updatedTopicMastery) {
            // Updated with authoritative database-calculated topic mastery
            setSyncStatus('synced');
            setLastSyncTime('Just now');
          }
        }
      } catch (err) {
        console.warn('[Progress Sync]: Local save complete; backend database sync deferred.');
        setSyncStatus('offline');
      }
    }
  };

  const setActiveRole = (role: UserRole) => {
    if (currentUser && currentUser.role !== role) {
      console.warn(`[Security Guard]: Role tampering blocked. User role is authoritatively locked to ${currentUser.role}.`);
      return;
    }
    setActiveRoleState(role);
    try {
      localStorage.setItem('lumina_active_role', role);
    } catch {}
  };

  const effectiveActiveRole: UserRole = currentUser ? (currentUser.role as UserRole) : activeRole;

  const setActiveStudentId = (id: string) => {
    // Authoritative check: If authenticated as student, lock strictly to the learner's own profile
    if (currentUser?.role === 'student') {
      const authorizedId = currentUser.studentId || (currentUser as any).studentProfile?.id;
      if (authorizedId && id !== authorizedId) {
        console.warn('[Security Guard]: Students cannot view or switch to peer learner profiles.');
        return;
      }
    }
    setActiveStudentIdState(id);
    try {
      localStorage.setItem('lumina_active_student_id', id);
    } catch {}
  };

  const login = async (credentials: {
    username: string;
    password?: string;
    pin?: string;
    studentId?: string;
  }): Promise<boolean> => {
    try {
      if (credentials.pin && credentials.studentId) {
        const res = await fetch('/api/auth/student-pin-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            studentId: credentials.studentId,
            pin: credentials.pin,
          }),
        });
        const data = await res.json();
        if (data.success && data.user) {
          setCurrentUser(data.user);
          setActiveRoleState('student');
          if (data.csrfToken) {
            setCsrfToken(data.csrfToken);
          }
          if (data.user.studentId) {
            setActiveStudentIdState(data.user.studentId);
          }
          navigate('/student');
          return true;
        }
        return false;
      }

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          username: credentials.username,
          password: credentials.password,
        }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser(data.user);
        setActiveRoleState(data.user.role as UserRole);
        if (data.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
        if (data.user.role === 'student' && data.user.studentId) {
          setActiveStudentIdState(data.user.studentId);
          navigate('/student');
        } else if (data.user.role === 'parent') {
          navigate('/parent');
        } else if (data.user.role === 'instructor') {
          navigate('/teacher');
        } else if (data.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
        return true;
      }
      return false;
    } catch (err) {
      console.error('[Login Error]:', err);
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (err) {
      console.warn('[Logout Error]:', err);
    }
    setCurrentUser(null);
    setCsrfToken(null);
    setActiveRoleState('student');
    localStorage.removeItem('lumina_active_role');
    navigate('/');
  };

  const register = async (regData: {
    username: string;
    password: string;
    name: string;
    role?: string;
    email?: string;
  }): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(regData),
      });
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser(data.user);
        setActiveRoleState(data.user.role as UserRole);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const getTopicMasteries = (studentId?: string): TopicMasteryRecord[] => {
    const targetId = studentId || activeStudent.id;
    const targetStudent = allStudents.find((s) => s.id === targetId) || activeStudent;
    return adaptiveLearningEngine.getStudentMasterySummary(
      targetId,
      targetStudent.gradeLevel,
      activityRecords
    ).topicMasteries;
  };

  const getRecommendations = (subjectFilter?: Subject): ActivityRecommendation[] => {
    return adaptiveLearningEngine.getNextActivityRecommendations(
      activeStudent.id,
      activeStudent.gradeLevel,
      subjectFilter,
      activityRecords
    );
  };

  const resetStudentProgress = (studentId: string) => {
    setActivityRecords((prev) => {
      const filtered = prev.filter((r) => r.studentId !== studentId || r.isDemoData);
      localStorage.setItem('lumina_activity_records', JSON.stringify(filtered));
      return filtered;
    });
  };

  return (
    <AppContext.Provider
      value={{
        activeRole: effectiveActiveRole,
        setActiveRole,
        activeStudent,
        setActiveStudentId,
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
        aiTutorContext,
        setAiTutorContext,
        activityRecords,
        recordActivityAttempt,
        getTopicMasteries,
        getRecommendations,
        resetStudentProgress,
        currentUser,
        login,
        logout,
        register,
        currentPath,
        navigate,
        isAuthLoading,
        csrfToken,
        authFetch,
        refreshSession: initSession,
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
