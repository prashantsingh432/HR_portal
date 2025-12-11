export default function AnalyticsChart() {
  const attendanceData = [
    { week: 'Week 1', present: 240, absent: 8 },
    { week: 'Week 2', present: 242, absent: 6 },
    { week: 'Week 3', present: 236, absent: 12 },
    { week: 'Week 4', present: 245, absent: 3 },
  ];

  const departmentData = [
    { name: 'Engineering', employees: 58, color: 'from-blue-500 to-blue-600' },
    { name: 'Design', employees: 22, color: 'from-purple-500 to-purple-600' },
    { name: 'Marketing', employees: 18, color: 'from-pink-500 to-pink-600' },
    { name: 'Sales', employees: 45, color: 'from-amber-500 to-amber-600' },
    { name: 'Operations', employees: 35, color: 'from-emerald-500 to-emerald-600' },
    { name: 'HR', employees: 12, color: 'from-cyan-500 to-cyan-600' },
  ];

  const maxEmployees = Math.max(...departmentData.map(d => d.employees));

  return (
    <div className="rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl p-8 hover:shadow-3xl transition-all duration-500">
      <h3 className="text-2xl font-black text-gray-950 dark:text-white mb-10 tracking-tight">Analytics Overview</h3>

      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300">Weekly Attendance Trend</h4>
          <span className="text-xs px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full font-medium">
            +2.1% this week
          </span>
        </div>
        <div className="flex items-end justify-between h-40 gap-3">
          {attendanceData.map((data, idx) => {
            const presentHeight = (data.present / 250) * 100;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-3 group">
                <div className="w-full relative h-28 rounded-lg overflow-hidden bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-600 p-1 group-hover:shadow-lg transition-shadow">
                  <div className="h-full flex gap-1">
                    <div
                      className="flex-1 bg-gradient-to-t from-green-500 to-green-400 rounded-md transition-all group-hover:shadow-md"
                      style={{ height: `${presentHeight}%` }}
                      title={`Present: ${data.present}`}
                    />
                    <div
                      className="flex-1 bg-gradient-to-t from-red-500 to-red-400 rounded-md transition-all group-hover:shadow-md"
                      style={{ height: `${(data.absent / 250) * 100}%` }}
                      title={`Absent: ${data.absent}`}
                    />
                  </div>
                </div>
                <p className="text-xs font-bold text-gray-600 dark:text-gray-400">{data.week}</p>
              </div>
            );
          })}
        </div>
        <div className="flex gap-6 mt-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 to-green-400" />
            <span className="font-medium text-gray-700 dark:text-gray-300">Present</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-red-500 to-red-400" />
            <span className="font-medium text-gray-700 dark:text-gray-300">Absent</span>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300">Employees by Department</h4>
        </div>
        <div className="space-y-4">
          {departmentData.map((dept, idx) => (
            <div key={idx} className="flex items-center gap-4 group">
              <div className="w-32 text-sm font-semibold text-gray-700 dark:text-gray-300">{dept.name}</div>
              <div className="flex-1">
                <div className="h-8 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-600 rounded-lg relative overflow-hidden">
                  <div
                    className={`h-full rounded-lg bg-gradient-to-r ${dept.color} flex items-center justify-end pr-3 transition-all duration-300 group-hover:shadow-lg group-hover:pr-4`}
                    style={{
                      width: `${(dept.employees / maxEmployees) * 100}%`,
                    }}
                  >
                    <span className="text-xs font-bold text-white">{dept.employees}</span>
                  </div>
                </div>
              </div>
              <div className="w-12 text-right text-sm font-bold text-gray-900 dark:text-white">
                {((dept.employees / 248) * 100).toFixed(0)}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
