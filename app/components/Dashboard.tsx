import React from 'react';
import StatCard from './StatCard';
import RecentActivity from './RecentActivity';
import UpcomingLeave from './UpcomingLeave';
import AnalyticsChart from './AnalyticsChart';

type ColorType = 'blue' | 'orange' | 'green' | 'purple';

interface StatItem {
  label: string;
  value: string;
  icon: string;
  color: ColorType;
  subtext?: string;
}

export default function Dashboard() {
  const stats: StatItem[] = [
    { label: 'Total Employees', value: '248', icon: '👥', color: 'blue', subtext: '+5 this month' },
    { label: 'Present Today', value: '234', icon: '✅', color: 'green', subtext: '94.4% attendance' },
    { label: 'On Leave Today', value: '12', icon: '📅', color: 'orange', subtext: '3 approved' },
    { label: 'Open Positions', value: '5', icon: '📋', color: 'purple', subtext: '2 urgent' },
  ];

  return (
    <div className="p-10 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 dark:from-slate-950 dark:via-slate-900/50 dark:to-purple-900/20 min-h-screen backdrop-blur-3xl">
      <div className="mb-16 flex items-center justify-between">
        <div className="max-w-2xl">
          <h2 className="text-6xl font-black text-gray-950 dark:text-white mb-3 tracking-tighter">Dashboard</h2>
          <p className="text-gray-600 dark:text-gray-400 text-base font-medium">Real-time HR insights and analytics</p>
        </div>
        <div className="text-right">
          <div className="inline-flex items-center gap-3 px-5 py-3 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
            <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></span>
            <span className="text-xs font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest">Live</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} trend={['+2.1%', '+1.2%', '-0.8%', '+1.0%'][index]} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="lg:col-span-2">
          <AnalyticsChart />
        </div>
        <div>
          <UpcomingLeave />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <RecentActivity />
      </div>
    </div>
  );
}
