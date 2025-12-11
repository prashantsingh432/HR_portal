'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import EmployeeDirectory from './components/EmployeeDirectory';
import LeaveManagement from './components/LeaveManagement';
import Performance from './components/Performance';
import Attendance from './components/Attendance';
import OrgChart from './components/OrgChart';
import Reports from './components/Reports';

type Page = 'dashboard' | 'employees' | 'leave' | 'performance' | 'attendance' | 'org-chart' | 'reports';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'employees' && <EmployeeDirectory />}
          {currentPage === 'leave' && <LeaveManagement />}
          {currentPage === 'performance' && <Performance />}
          {currentPage === 'attendance' && <Attendance />}
          {currentPage === 'org-chart' && <OrgChart />}
          {currentPage === 'reports' && <Reports />}
        </main>
      </div>
    </div>
  );
}
