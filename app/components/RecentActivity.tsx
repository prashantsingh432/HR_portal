export default function RecentActivity() {
  const activities = [
    { type: 'hire', name: 'Sarah Johnson', role: 'Product Designer', time: '2 hours ago' },
    { type: 'promotion', name: 'Mike Chen', role: 'Senior Developer', time: '1 day ago' },
    { type: 'leave', name: 'Emily Rodriguez', duration: '5 days', time: '3 days ago' },
    { type: 'review', name: 'Alex Kumar', rating: '4.8/5', time: '1 week ago' },
    { type: 'hire', name: 'Lisa Wong', role: 'Marketing Manager', time: '1 week ago' },
  ];

  const getActivityIcon = (type: string) => {
    const icons: Record<string, string> = {
      hire: '✨',
      promotion: '🎉',
      leave: '📅',
      review: '⭐',
    };
    return icons[type] || '📌';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0 last:pb-0">
            <div className="text-2xl">{getActivityIcon(activity.type)}</div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                {activity.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {activity.type === 'hire' && `Hired as ${activity.role}`}
                {activity.type === 'promotion' && `Promoted to ${activity.role}`}
                {activity.type === 'leave' && `Leave approved for ${activity.duration}`}
                {activity.type === 'review' && `Performance review: ${activity.rating}`}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
