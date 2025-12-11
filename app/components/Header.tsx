'use client';

import { useState } from 'react';

interface Notification {
  id: number;
  type: 'alert' | 'info' | 'success';
  message: string;
  time: string;
  read: boolean;
}

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'alert',
      message: 'New leave request from Emily Rodriguez requires approval',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 2,
      type: 'success',
      message: 'Performance review for Sarah Johnson completed',
      time: '5 hours ago',
      read: false,
    },
    {
      id: 3,
      type: 'info',
      message: 'Monthly HR report is ready for download',
      time: '1 day ago',
      read: true,
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      alert: '⚠️',
      info: 'ℹ️',
      success: '✅',
    };
    return icons[type];
  };

  const getTypeColor = (type: string) => {
    if (type === 'alert') return 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300';
    if (type === 'success') return 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300';
    return 'bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300';
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              👋 Welcome back!
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {unreadCount > 0 && `You have ${unreadCount} pending notification${unreadCount !== 1 ? 's' : ''}`}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative p-2.5 rounded-lg transition-all duration-200 ${
                showNotifications
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              🔔
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-gradient-to-br from-red-500 to-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute top-14 right-0 w-96 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    Notifications
                  </h3>
                  <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full font-medium">
                    {unreadCount} new
                  </span>
                </div>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-3 rounded-lg text-sm transition-all border ${getTypeColor(notif.type)} ${
                        notif.read ? 'opacity-60' : 'font-medium'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-lg mt-0.5">{getTypeIcon(notif.type)}</span>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 dark:text-white">{notif.message}</p>
                          <p className="text-xs opacity-60 mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold py-2">
                  View All →
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 pl-4 border-l border-gray-200 dark:border-gray-700">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">John Doe</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Administrator</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:shadow-lg hover:scale-110 transition-all">
              JD
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
