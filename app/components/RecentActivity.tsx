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
    <div className="rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl p-8 hover:shadow-3xl transition-all duration-500">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-black text-gray-950 dark:text-white tracking-tight">Recent Activity</h3>
        <button className="text-xs px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-full font-black uppercase tracking-widest shadow-lg shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-110 transition-all duration-300">
          View All
        </button>
      </div>
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-blue-800/20 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
                {getActivityIcon(activity.type)}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                {activity.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium">
                {activity.type === 'hire' && `✨ Hired as ${activity.role}`}
                {activity.type === 'promotion' && `🎉 Promoted to ${activity.role}`}
                {activity.type === 'leave' && `📅 Leave approved for ${activity.duration}`}
                {activity.type === 'review' && `⭐ Performance review: ${activity.rating}`}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{activity.time}</p>
            </div>
            <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline">
                View →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
