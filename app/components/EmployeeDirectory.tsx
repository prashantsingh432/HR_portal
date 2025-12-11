'use client';

import { useState } from 'react';

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  joinDate: string;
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
      phone: '+1 (555) 123-4567',
      joinDate: '2021-03-15',
      status: 'active',
      avatar: 'SJ',
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Senior Developer',
      department: 'Engineering',
      email: 'mike.chen@company.com',
      phone: '+1 (555) 234-5678',
      joinDate: '2020-06-20',
      status: 'active',
      avatar: 'MC',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Project Manager',
      department: 'Operations',
      email: 'emily.r@company.com',
      phone: '+1 (555) 345-6789',
      joinDate: '2022-01-10',
      status: 'on-leave',
      avatar: 'ER',
    },
    {
      id: 4,
      name: 'Alex Kumar',
      role: 'Data Analyst',
      department: 'Analytics',
      email: 'alex.kumar@company.com',
      phone: '+1 (555) 456-7890',
      joinDate: '2021-09-05',
      status: 'active',
      avatar: 'AK',
    },
    {
      id: 5,
      name: 'Lisa Wong',
      role: 'Marketing Manager',
      department: 'Marketing',
      email: 'lisa.wong@company.com',
      phone: '+1 (555) 567-8901',
      joinDate: '2020-11-12',
      status: 'active',
      avatar: 'LW',
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'HR Specialist',
      department: 'Human Resources',
      email: 'james.wilson@company.com',
      phone: '+1 (555) 678-9012',
      joinDate: '2019-05-22',
      status: 'active',
      avatar: 'JW',
    },
  ]);

  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'department' | 'joinDate'>('name');
  const [selectedEmployee, setSelectedEmployee] = useState<number | null>(null);

  const departments = ['all', ...new Set(employees.map(e => e.department))];
  const statuses = ['all', 'active', 'on-leave', 'inactive'];

  const filteredEmployees = employees.filter(emp => {
    const searchLower = search.toLowerCase();
    const matchesSearch =
      emp.name.toLowerCase().includes(searchLower) ||
      emp.role.toLowerCase().includes(searchLower) ||
      emp.department.toLowerCase().includes(searchLower) ||
      emp.email.toLowerCase().includes(searchLower);

    const matchesDepartment = departmentFilter === 'all' || emp.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || emp.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'department') {
      return a.department.localeCompare(b.department);
    } else if (sortBy === 'joinDate') {
      return new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime();
    }
    return 0;
  });

  const getStatusColor = (status: string) => {
    if (status === 'active') return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
    if (status === 'on-leave') return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300';
    return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
  };

  const selectedEmp = employees.find(e => e.id === selectedEmployee);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Employee Directory</h2>
        <p className="text-gray-600 dark:text-gray-400">Manage and view all employees ({filteredEmployees.length})</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Search
            </label>
            <input
              type="text"
              placeholder="Name, role, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status === 'all'
                    ? 'All Status'
                    : status === 'on-leave'
                      ? 'On Leave'
                      : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'department' | 'joinDate')}
              className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="name">Name</option>
              <option value="department">Department</option>
              <option value="joinDate">Join Date (Newest)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEmployees.map((employee) => (
              <div
                key={employee.id}
                onClick={() => setSelectedEmployee(employee.id)}
                className={`rounded-lg shadow-sm border p-6 cursor-pointer transition-all ${
                  selectedEmployee === employee.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-400 dark:border-blue-600'
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-md'
                }`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                    {employee.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{employee.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{employee.role}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  <p className="text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Department:</span> {employee.department}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 truncate">
                    <span className="font-medium">Email:</span>{' '}
                    <a href={`mailto:${employee.email}`} className="text-blue-600 dark:text-blue-400 hover:underline" onClick={(e) => e.stopPropagation()}>
                      {employee.email}
                    </a>
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                    {employee.status === 'on-leave' ? 'On Leave' : employee.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedEmp && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 h-fit sticky top-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Employee Details</h3>

            <div className="flex flex-col items-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl mb-4">
                {selectedEmp.avatar}
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white text-center">
                {selectedEmp.name}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm text-center">{selectedEmp.role}</p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Department</p>
                <p className="font-semibold text-gray-900 dark:text-white">{selectedEmp.department}</p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Email</p>
                <a href={`mailto:${selectedEmp.email}`} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline break-all">
                  {selectedEmp.email}
                </a>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Phone</p>
                <a href={`tel:${selectedEmp.phone}`} className="font-semibold text-gray-900 dark:text-white hover:text-blue-600">
                  {selectedEmp.phone}
                </a>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Join Date</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {new Date(selectedEmp.joinDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedEmp.status)}`}>
                  {selectedEmp.status === 'on-leave' ? 'On Leave' : selectedEmp.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Edit Profile
              </button>
            </div>
          </div>
        )}
      </div>

      {filteredEmployees.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No employees found matching your search.</p>
        </div>
      )}
    </div>
  );
}
