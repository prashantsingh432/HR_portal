export default function AnalyticsChart() {
  const attendanceData = [
    { week: 'Week 1', present: 240, absent: 8 },
    { week: 'Week 2', present: 242, absent: 6 },
    { week: 'Week 3', present: 236, absent: 12 },
    { week: 'Week 4', present: 245, absent: 3 },
  ];

  const departmentData = [
    { name: 'Engineering', employees: 58, color: '#3b82f6' },
    { name: 'Design', employees: 22, color: '#8b5cf6' },
    { name: 'Marketing', employees: 18, color: '#ec4899' },
    { name: 'Sales', employees: 45, color: '#f59e0b' },
    { name: 'Operations', employees: 35, color: '#10b981' },
    { name: 'HR', employees: 12, color: '#06b6d4' },
  ];

  const maxEmployees = Math.max(...departmentData.map(d => d.employees));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Analytics Overview</h3>

      <div className="mb-8">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Weekly Attendance Trend</h4>
        <div className="flex items-end justify-between h-32 gap-2">
          {attendanceData.map((data, idx) => {
            const presentHeight = (data.present / 250) * 100;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full relative h-24 bg-gray-100 dark:bg-gray-700 rounded-t-lg overflow-hidden">
                  <div className="absolute bottom-0 w-full flex h-full">
                    <div
                      className="bg-green-500 flex-1"
                      style={{ height: `${presentHeight}%` }}
                      title={`Present: ${data.present}`}
                    />
                    <div
                      className="bg-red-500 flex-1"
                      style={{ height: `${(data.absent / 250) * 100}%` }}
                      title={`Absent: ${data.absent}`}
                    />
                  </div>
                </div>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400">{data.week}</p>
              </div>
            );
          })}
        </div>
        <div className="flex gap-4 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded" />
            <span className="text-gray-600 dark:text-gray-400">Present</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded" />
            <span className="text-gray-600 dark:text-gray-400">Absent</span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Employees by Department</h4>
        <div className="space-y-3">
          {departmentData.map((dept, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-24 text-sm font-medium text-gray-700 dark:text-gray-300">{dept.name}</div>
              <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-6 relative overflow-hidden">
                <div
                  className="h-full rounded-full flex items-center justify-end pr-2 transition-all"
                  style={{
                    width: `${(dept.employees / maxEmployees) * 100}%`,
                    backgroundColor: dept.color,
                  }}
                />
              </div>
              <div className="w-12 text-right text-sm font-semibold text-gray-900 dark:text-white">
                {dept.employees}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
