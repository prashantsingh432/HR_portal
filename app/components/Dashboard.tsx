import React from 'react';
import StatCard from './StatCard';
import RecentActivity from './RecentActivity';
import UpcomingLeave from './UpcomingLeave';

type ColorType = 'blue' | 'orange' | 'green' | 'purple';

interface StatItem {
  label: string;
  value: string;
  icon: string;
  color: ColorType;
}

export default function Dashboard() {
  const stats: StatItem[] = [
    { label: 'Total Employees', value: '248', icon: '👥', color: 'blue' },
    { label: 'On Leave Today', value: '12', icon: '📅', color: 'orange' },
    { label: 'New Hires (This Month)', value: '8', icon: '✨', color: 'green' },
    { label: 'Open Positions', value: '5', icon: '📋', color: 'purple' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h2>
        <p className="text-gray-600 dark:text-gray-400">Welcome to the HR Portal</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <div>
          <UpcomingLeave />
        </div>
      </div>
    </div>
  );
}
