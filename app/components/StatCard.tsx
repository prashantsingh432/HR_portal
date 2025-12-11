interface StatCardProps {
  label: string;
  value: string;
  icon: string;
  color: 'blue' | 'orange' | 'green' | 'purple';
  subtext?: string;
  trend?: string;
}

export default function StatCard({ label, value, icon, color, subtext, trend }: StatCardProps) {
  const colorClasses = {
    blue: 'from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-700',
    orange: 'from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/20 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-700',
    green: 'from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-700',
    purple: 'from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/20 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-700',
  };

  const iconBgClasses = {
    blue: 'bg-blue-200 dark:bg-blue-900/50',
    orange: 'bg-orange-200 dark:bg-orange-900/50',
    green: 'bg-green-200 dark:bg-green-900/50',
    purple: 'bg-purple-200 dark:bg-purple-900/50',
  };

  return (
    <div className={`relative overflow-hidden rounded-xl p-6 border bg-gradient-to-br ${colorClasses[color]} hover:shadow-lg transition-all duration-300 cursor-pointer group`}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-5 bg-white transition-opacity"></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-lg ${iconBgClasses[color]}`}>
            <span className="text-2xl">{icon}</span>
          </div>
          {trend && (
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30' : 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30'}`}>
              {trend}
            </span>
          )}
        </div>
        <p className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-1">{label}</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-3">{value}</p>
        {subtext && <p className="text-xs text-gray-600 dark:text-gray-400">{subtext}</p>}
      </div>
    </div>
  );
}
