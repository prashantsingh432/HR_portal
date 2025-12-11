'use client';

import { useState } from 'react';

interface ReportType {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  metrics: string[];
}

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState<string>('employee-summary');
  const [exportFormat, setExportFormat] = useState<'pdf' | 'csv' | 'excel'>('pdf');
  const [dateRange, setDateRange] = useState({ start: '2024-01-01', end: '2024-12-31' });

  const reports: ReportType[] = [
    {
      id: 'employee-summary',
      name: 'Employee Summary Report',
      description: 'Overview of all employees with key information',
      category: 'Employee Management',
      icon: '👥',
      metrics: ['Total Employees', 'Active', 'New Hires', 'Turnover Rate'],
    },
    {
      id: 'attendance',
      name: 'Attendance Report',
      description: 'Detailed attendance and punctuality analysis',
      category: 'Attendance',
      icon: '📍',
      metrics: ['Present Days', 'Absent Days', 'Late Arrivals', 'Attendance %'],
    },
    {
      id: 'leave-analysis',
      name: 'Leave Analysis Report',
      description: 'Comprehensive leave usage and trends',
      category: 'Leave',
      icon: '📅',
      metrics: ['Leave Taken', 'Leave Pending', 'Sick Leave', 'Casual Leave'],
    },
    {
      id: 'performance',
      name: 'Performance Review Report',
      description: 'Employee performance ratings and feedback',
      category: 'Performance',
      icon: '⭐',
      metrics: ['Average Rating', 'Top Performers', 'Development Areas', 'Goals Met'],
    },
    {
      id: 'salary',
      name: 'Salary & Compensation Report',
      description: 'Salary analysis by department and designation',
      category: 'Payroll',
      icon: '💰',
      metrics: ['Total Payroll', 'Avg Salary', 'By Department', 'Cost per Employee'],
    },
    {
      id: 'department',
      name: 'Department Report',
      description: 'Department-wise employee and performance data',
      category: 'Organization',
      icon: '🏢',
      metrics: ['Headcount', 'Vacancies', 'Avg Performance', 'Budget Utilization'],
    },
  ];

  const reportData = {
    'employee-summary': {
      title: 'Employee Summary Report',
      data: [
        { metric: 'Total Employees', value: '248', target: '250', variance: '-0.8%' },
        { metric: 'Active Employees', value: '242', target: '240', variance: '+0.8%' },
        { metric: 'New Hires (This Year)', value: '18', target: '20', variance: '-10%' },
        { metric: 'Voluntary Turnover', value: '3.2%', target: '5%', variance: '-36%' },
      ],
    },
    'attendance': {
      title: 'Attendance Report',
      data: [
        { metric: 'Overall Attendance', value: '94.4%', target: '95%', variance: '-0.6%' },
        { metric: 'Total Present Days', value: '4,725', target: '4,800', variance: '-1.6%' },
        { metric: 'Total Absent Days', value: '234', target: '200', variance: '+17%' },
        { metric: 'Late Arrivals', value: '89', target: '50', variance: '+78%' },
      ],
    },
    'leave-analysis': {
      title: 'Leave Analysis Report',
      data: [
        { metric: 'Total Leave Days Used', value: '1,234', target: '1,200', variance: '+2.8%' },
        { metric: 'Sick Leave', value: '345', target: '300', variance: '+15%' },
        { metric: 'Casual Leave', value: '789', target: '850', variance: '-7.2%' },
        { metric: 'Pending Approval', value: '12', target: '10', variance: '+20%' },
      ],
    },
    'performance': {
      title: 'Performance Review Report',
      data: [
        { metric: 'Average Rating', value: '4.2/5', target: '4.0/5', variance: '+5%' },
        { metric: 'Top Performers (4.5+)', value: '68', target: '60', variance: '+13.3%' },
        { metric: 'Needs Improvement (<3.5)', value: '15', target: '20', variance: '-25%' },
        { metric: 'Goals Completion Rate', value: '87%', target: '90%', variance: '-3.3%' },
      ],
    },
    'salary': {
      title: 'Salary & Compensation Report',
      data: [
        { metric: 'Total Monthly Payroll', value: '$2.4M', target: '$2.5M', variance: '-4%' },
        { metric: 'Average Salary', value: '$9,677', target: '$10,000', variance: '-3.2%' },
        { metric: 'Salary Range Spread', value: '1:8.5', target: '1:8', variance: '+6.2%' },
        { metric: 'Benefits Cost %', value: '18.5%', target: '18%', variance: '+0.5%' },
      ],
    },
    'department': {
      title: 'Department Report',
      data: [
        { metric: 'Engineering Headcount', value: '58', target: '60', variance: '-3.3%' },
        { metric: 'Open Vacancies', value: '5', target: '3', variance: '+66.7%' },
        { metric: 'Avg Department Performance', value: '4.3/5', target: '4.2/5', variance: '+2.4%' },
        { metric: 'Budget Utilization', value: '88%', target: '90%', variance: '-2.2%' },
      ],
    },
  };

  const currentReportData =
    reportData[selectedReport as keyof typeof reportData] || reportData['employee-summary'];
  const currentReport = reports.find(r => r.id === selectedReport);

  const handleExport = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `${selectedReport}-${timestamp}.${exportFormat === 'pdf' ? 'pdf' : exportFormat === 'csv' ? 'csv' : 'xlsx'}`;

    if (exportFormat === 'csv') {
      const csv = [
        ['Metric', 'Value', 'Target', 'Variance'],
        ...currentReportData.data.map(row => [row.metric, row.value, row.target, row.variance]),
      ]
        .map(row => row.join(','))
        .join('\n');

      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
    } else {
      alert(`Exporting ${currentReportData.title} as ${exportFormat.toUpperCase()}...`);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Reports & Analytics</h2>
        <p className="text-gray-600 dark:text-gray-400">Generate and view comprehensive HR reports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Available Reports</h3>
            <div className="space-y-2">
              {reports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    selectedReport === report.id
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{report.icon}</span>
                    <div className="text-sm">
                      <p className="font-medium">{report.name}</p>
                      <p className="text-xs opacity-70">{report.category}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {currentReportData.title}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Export Format
                </label>
                <div className="flex gap-2">
                  {(['pdf', 'csv', 'excel'] as const).map((format) => (
                    <button
                      key={format}
                      onClick={() => setExportFormat(format)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        exportFormat === format
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {format === 'excel' ? 'Excel' : format.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleExport}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                📥 Export Report
              </button>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Report Metrics</h4>
              <div className="space-y-3">
                {currentReportData.data.map((row, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{row.metric}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Target: {row.target}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900 dark:text-white">{row.value}</p>
                      <p
                        className={`text-sm font-medium ${
                          row.variance.startsWith('+')
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-blue-600 dark:text-blue-400'
                        }`}
                      >
                        {row.variance}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {currentReport && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">About this report</h3>
          <p className="text-sm text-blue-800 dark:text-blue-300 mb-3">{currentReport.description}</p>
          <div className="flex flex-wrap gap-2">
            {currentReport.metrics.map((metric, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium"
              >
                {metric}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
