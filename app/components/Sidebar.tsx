import React from 'react';

type Page = 'dashboard' | 'employees' | 'leave' | 'performance' | 'attendance' | 'org-chart' | 'reports';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'employees', label: 'Employees', icon: '👥' },
    { id: 'org-chart', label: 'Organization', icon: '🏛️' },
    { id: 'attendance', label: 'Attendance', icon: '📍' },
    { id: 'leave', label: 'Leave Management', icon: '📅' },
    { id: 'performance', label: 'Performance', icon: '⭐' },
    { id: 'reports', label: 'Reports', icon: '📈' },
  ];

  return (
    <aside className="w-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-800/50 shadow-2xl flex flex-col h-screen">
      <div className="p-6 border-b border-gray-100/50 dark:border-gray-800/50">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-2xl shadow-lg shadow-blue-500/30">
            🏢
          </div>
          <div>
            <h1 className="text-lg font-black text-gray-950 dark:text-white tracking-tight">HR Portal</h1>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">v1.0</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id as Page)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 relative group ${
              currentPage === item.id
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold shadow-lg'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <span className={`text-xl transition-transform group-hover:scale-110 ${currentPage === item.id ? 'scale-110' : ''}`}>
              {item.icon}
            </span>
            <span>{item.label}</span>
            {currentPage === item.id && (
              <div className="absolute right-0 w-1 h-8 bg-white dark:bg-blue-400 rounded-l-full"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-gray-700 hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">John Doe</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
