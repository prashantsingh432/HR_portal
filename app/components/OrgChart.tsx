'use client';

import { useState } from 'react';

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  reportingTo?: number;
  directReports: number;
}

export default function OrgChart() {
  const [employees] = useState<Employee[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO',
      department: 'Executive',
      directReports: 4,
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Head of Engineering',
      department: 'Engineering',
      reportingTo: 1,
      directReports: 3,
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Head of Operations',
      department: 'Operations',
      reportingTo: 1,
      directReports: 2,
    },
    {
      id: 4,
      name: 'Alex Kumar',
      role: 'Head of Design',
      department: 'Design',
      reportingTo: 1,
      directReports: 2,
    },
    {
      id: 5,
      name: 'Lisa Wong',
      role: 'Head of Marketing',
      department: 'Marketing',
      reportingTo: 1,
      directReports: 1,
    },
    {
      id: 6,
      name: 'John Smith',
      role: 'Senior Engineer',
      department: 'Engineering',
      reportingTo: 2,
      directReports: 0,
    },
    {
      id: 7,
      name: 'David Lee',
      role: 'Senior Engineer',
      department: 'Engineering',
      reportingTo: 2,
      directReports: 0,
    },
    {
      id: 8,
      name: 'Maria Santos',
      role: 'Operations Manager',
      department: 'Operations',
      reportingTo: 3,
      directReports: 0,
    },
  ]);

  const [selectedEmployee, setSelectedEmployee] = useState<number | null>(1);
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');

  const departments = ['all', ...new Set(employees.map(e => e.department))];
  const filteredEmployees = employees.filter(e =>
    departmentFilter === 'all' ? true : e.department === departmentFilter
  );

  const selectedEmpData = employees.find(e => e.id === selectedEmployee);
  const directReports = employees.filter(e => e.reportingTo === selectedEmployee);

  const getAvatarColor = (department: string) => {
    const colors: Record<string, string> = {
      Engineering: 'from-blue-400 to-blue-600',
      Operations: 'from-green-400 to-green-600',
      Design: 'from-purple-400 to-purple-600',
      Marketing: 'from-pink-400 to-pink-600',
      Executive: 'from-amber-400 to-amber-600',
    };
    return colors[department] || 'from-gray-400 to-gray-600';
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Organization Chart</h2>
        <p className="text-gray-600 dark:text-gray-400">View your organization structure and reporting lines</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Filter by Department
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

            <div className="space-y-4">
              <div className="text-center mb-8">
                <div
                  className="inline-block cursor-pointer"
                  onClick={() => setSelectedEmployee(1)}
                >
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${getAvatarColor('Executive')} flex items-center justify-center text-white font-bold text-2xl mx-auto mb-2 ${
                    selectedEmployee === 1 ? 'ring-4 ring-blue-500' : ''
                  }`}>
                    SJ
                  </div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">Sarah Johnson</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">CEO</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {filteredEmployees.filter(e => e.reportingTo === 1).map((emp) => (
                  <div
                    key={emp.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      selectedEmployee === emp.id
                        ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                        : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-gray-400'
                    }`}
                    onClick={() => setSelectedEmployee(emp.id)}
                  >
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getAvatarColor(emp.department)} flex items-center justify-center text-white font-bold mx-auto mb-2`}>
                      {emp.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm text-center">
                      {emp.name.split(' ')[0]}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 text-center">{emp.role}</p>
                  </div>
                ))}
              </div>

              {directReports.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    Direct Reports ({directReports.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {directReports.map((emp) => (
                      <div
                        key={emp.id}
                        className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 cursor-pointer hover:border-gray-400"
                        onClick={() => setSelectedEmployee(emp.id)}
                      >
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{emp.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{emp.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {selectedEmpData && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Employee Details</h3>

            <div className="flex flex-col items-center mb-6">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${getAvatarColor(selectedEmpData.department)} flex items-center justify-center text-white font-bold text-2xl mb-4`}>
                {selectedEmpData.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white text-center">
                {selectedEmpData.name}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{selectedEmpData.role}</p>
            </div>

            <div className="space-y-4">
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Department</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedEmpData.department}</p>
              </div>

              {selectedEmpData.reportingTo && (
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Reports To</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {employees.find(e => e.id === selectedEmpData.reportingTo)?.name}
                  </p>
                </div>
              )}

              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Direct Reports</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedEmpData.directReports}</p>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                View Full Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
