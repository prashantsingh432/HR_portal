'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import EmployeeDirectory from './components/EmployeeDirectory';
import LeaveManagement from './components/LeaveManagement';
import Performance from './components/Performance';

type Page = 'dashboard' | 'employees' | 'leave' | 'performance';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'employees' && <EmployeeDirectory />}
        {currentPage === 'leave' && <LeaveManagement />}
        {currentPage === 'performance' && <Performance />}
      </main>
    </div>
  );
}
