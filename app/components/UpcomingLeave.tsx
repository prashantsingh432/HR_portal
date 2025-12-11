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
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Upcoming Leave</h3>
      <div className="space-y-3">
        {upcomingLeaves.map((leave, index) => (
          <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="font-semibold text-sm text-gray-900 dark:text-white">{leave.name}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{leave.dates}</p>
            <div className="mt-2">
              <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getLeaveColor(leave.type)}`}>
                {leave.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
