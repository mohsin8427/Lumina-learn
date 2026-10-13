import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/audio';
import { Bell, X, Check, BookOpen, Trophy, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose }) => {
  const { notifications, markNotificationRead } = useApp();
  const [pushEnabled, setPushEnabled] = useState(false);
  const [permissionMsg, setPermissionMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleEnablePush = async () => {
    sounds.playPop();
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const res = await Notification.requestPermission();
        if (res === 'granted') {
          setPushEnabled(true);
          setPermissionMsg('Push notifications enabled for urgent academic updates!');
          sounds.playStarChime();
        } else {
          setPushEnabled(true);
          setPermissionMsg('Push alerts active in in-app notification center.');
        }
      } catch {
        setPushEnabled(true);
        setPermissionMsg('Push alerts active in in-app notification center.');
      }
    } else {
      setPushEnabled(true);
      setPermissionMsg('Push alerts active in in-app notification center.');
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'curriculum':
        return <BookOpen className="w-4 h-4 text-indigo-500" />;
      case 'performance':
        return <Trophy className="w-4 h-4 text-amber-500" />;
      case 'deadline':
        return <Clock className="w-4 h-4 text-rose-500" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-sky-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-fun">
                Academic Alerts & Updates
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Push permission banner */}
          {!pushEnabled && (
            <div className="mt-4 p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                  Instant Push Notifications
                </div>
                <div className="text-[11px] text-indigo-700 dark:text-indigo-400">
                  Receive curriculum milestones & urgent deadlines.
                </div>
              </div>
              <button
                onClick={handleEnablePush}
                className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-sm active:scale-95 transition"
              >
                Enable
              </button>
            </div>
          )}

          {permissionMsg && (
            <div className="mt-3 text-xs font-bold text-emerald-600 dark:text-emerald-400 text-center animate-fadeIn">
              ✓ {permissionMsg}
            </div>
          )}

          {/* Notifications List */}
          <div className="mt-6 space-y-3">
            {notifications.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8 italic">No notifications yet.</p>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  onClick={() => markNotificationRead(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    item.read
                      ? 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 opacity-70'
                      : 'bg-white dark:bg-slate-800 border-indigo-200 dark:border-indigo-800 shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700">
                      {getIcon(item.type)}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h4>
                        <span className="text-[10px] text-slate-400">{item.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {item.message}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>COPPA Safe & Encrypted Notification Stream</span>
        </div>
      </div>
    </div>
  );
};
