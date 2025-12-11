'use client';

import { useState } from 'react';

interface AttendanceRecord {
  id: number;
  employeeName: string;
  department: string;
  date: string;
  checkInTime: string;
  checkOutTime: string;
  status: 'present' | 'absent' | 'late' | 'half-day';
  workingHours: string;
}

export default function Attendance() {
  const [records] = useState<AttendanceRecord[]>([
    {
      id: 1,
      employeeName: 'Sarah Johnson',
      department: 'Design',
      date: '2024-12-11',
      checkInTime: '09:00',
      checkOutTime: '18:30',
      status: 'present',
      workingHours: '9.5',
    },
    {
      id: 2,
      employeeName: 'Mike Chen',
      department: 'Engineering',
      date: '2024-12-11',
      checkInTime: '08:45',
      checkOutTime: '17:45',
      status: 'present',
      workingHours: '9.0',
    },
    {
      id: 3,
      employeeName: 'Emily Rodriguez',
      department: 'Operations',
      date: '2024-12-11',
      checkInTime: '09:30',
      checkOutTime: '14:00',
      status: 'half-day',
      workingHours: '4.5',
    },
    {
      id: 4,
      employeeName: 'Lisa Garcia',
      department: 'Marketing',
      date: '2024-12-11',
      checkInTime: '−',
      checkOutTime: '−',
      status: 'absent',
      workingHours: '0.0',
    },
    {
      id: 5,
      employeeName: 'David Lee',
      department: 'Engineering',
      date: '2024-12-11',
      checkInTime: '09:15',
      checkOutTime: '18:00',
      status: 'present',
      workingHours: '8.75',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'present' | 'absent' | 'late' | 'half-day'>('all');
  const [dateFilter, setDateFilter] = useState('2024-12-11');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');

  const departments = ['all', 'Design', 'Engineering', 'Operations', 'Marketing'];

  const filteredRecords = records.filter(record => {
    const statusMatch = filter === 'all' || record.status === filter;
    const dateMatch = record.date === dateFilter;
    const deptMatch = departmentFilter === 'all' || record.department === departmentFilter;
    return statusMatch && dateMatch && deptMatch;
  });

  const getStatusColor = (status: string) => {
    if (status === 'present') return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
    if (status === 'absent') return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300';
    if (status === 'late') return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
    return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
  };

  const getStatusIcon = (status: string) => {
    const icons: Record<string, string> = {
      present: '✅',
      absent: '❌',
      late: '⚠️',
      'half-day': '🕐',
    };
    return icons[status];
  };

  const stats = {
    present: records.filter(r => r.status === 'present').length,
    absent: records.filter(r => r.status === 'absent').length,
    late: records.filter(r => r.status === 'late').length,
    halfDay: records.filter(r => r.status === 'half-day').length,
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Attendance Tracking</h2>
        <p className="text-gray-600 dark:text-gray-400">Monitor employee attendance and working hours</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Present Today</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.present}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Absent</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.absent}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Late Arrivals</p>
          <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.late}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Half Day</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.halfDay}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Date
            </label>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Department
            </label>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Status
            </label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as 'all' | 'present' | 'absent' | 'late' | 'half-day')}
              className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
              <option value="half-day">Half Day</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-300">
                  Employee
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-300">
                  Department
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-300">
                  Check-In
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-300">
                  Check-Out
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-300">
                  Working Hours
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700 dark:text-gray-300">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {record.employeeName}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.department}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.checkInTime}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.checkOutTime}</td>
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    {record.workingHours} hrs
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {getStatusIcon(record.status)} {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">No attendance records found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
