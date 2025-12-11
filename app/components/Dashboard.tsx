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
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h2>
          <p className="text-gray-600 dark:text-gray-400">HR Overview & Analytics</p>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Last updated: Today at 02:45 PM
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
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
