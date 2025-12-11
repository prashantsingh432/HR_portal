'use client';

import { useState } from 'react';

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  email: string;
  status: 'active' | 'on-leave' | 'inactive';
  avatar: string;
}

export default function EmployeeDirectory() {
  const [employees] = useState<Employee[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Product Designer',
      department: 'Design',
      email: 'sarah.johnson@company.com',
      status: 'active',
      avatar: 'SJ',
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Senior Developer',
      department: 'Engineering',
      email: 'mike.chen@company.com',
      status: 'active',
      avatar: 'MC',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Project Manager',
      department: 'Operations',
      email: 'emily.r@company.com',
      status: 'on-leave',
      avatar: 'ER',
    },
    {
      id: 4,
      name: 'Alex Kumar',
      role: 'Data Analyst',
      department: 'Analytics',
      email: 'alex.kumar@company.com',
      status: 'active',
      avatar: 'AK',
    },
    {
      id: 5,
      name: 'Lisa Wong',
      role: 'Marketing Manager',
      department: 'Marketing',
      email: 'lisa.wong@company.com',
      status: 'active',
      avatar: 'LW',
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'HR Specialist',
      department: 'Human Resources',
      email: 'james.wilson@company.com',
      status: 'active',
      avatar: 'JW',
    },
  ]);

  const [search, setSearch] = useState('');

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.role.toLowerCase().includes(search.toLowerCase()) ||
    emp.department.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    if (status === 'active') return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
    if (status === 'on-leave') return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300';
    return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Employee Directory</h2>
        <p className="text-gray-600 dark:text-gray-400">Manage and view all employees</p>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search employees by name, role, or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee) => (
          <div
            key={employee.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                {employee.avatar}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white">{employee.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{employee.role}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4 text-sm">
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-medium">Department:</span> {employee.department}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-medium">Email:</span>{' '}
                <a href={`mailto:${employee.email}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                  {employee.email}
                </a>
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                {employee.status === 'on-leave' ? 'On Leave' : employee.status === 'active' ? 'Active' : 'Inactive'}
              </span>
              <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium">
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No employees found matching your search.</p>
        </div>
      )}
    </div>
  );
}
