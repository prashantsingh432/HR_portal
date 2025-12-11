export default function UpcomingLeave() {
  const upcomingLeaves = [
    { name: 'James Wilson', dates: 'Dec 20-27', type: 'Vacation' },
    { name: 'Lisa Garcia', dates: 'Dec 22-24', type: 'Sick' },
    { name: 'David Lee', dates: 'Jan 2-10', type: 'Vacation' },
    { name: 'Maria Santos', dates: 'Jan 15-22', type: 'Vacation' },
  ];

  const getLeaveColor = (type: string) => {
    if (type === 'Vacation') return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
    if (type === 'Sick') return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300';
    return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300';
  };

  return (
    <div className="rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl p-8 hover:shadow-3xl transition-all duration-500">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-black text-gray-950 dark:text-white tracking-tight">Upcoming Leave</h3>
        <span className="text-3xl drop-shadow-lg">📅</span>
      </div>
      <div className="space-y-3">
        {upcomingLeaves.map((leave, index) => (
          <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-600 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-2">
              <p className="font-bold text-sm text-gray-900 dark:text-white">{leave.name}</p>
              <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${getLeaveColor(leave.type)}`}>
                {leave.type}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-300 font-medium flex items-center gap-1">
              📆 {leave.dates}
            </p>
            <div className="mt-3 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
