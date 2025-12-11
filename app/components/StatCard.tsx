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
    blue: 'from-blue-500/10 via-blue-500/5 to-transparent dark:from-blue-500/20 dark:via-blue-500/10 dark:to-transparent text-blue-700 dark:text-blue-300 border-blue-200/50 dark:border-blue-500/30',
    orange: 'from-orange-500/10 via-orange-500/5 to-transparent dark:from-orange-500/20 dark:via-orange-500/10 dark:to-transparent text-orange-700 dark:text-orange-300 border-orange-200/50 dark:border-orange-500/30',
    green: 'from-green-500/10 via-green-500/5 to-transparent dark:from-green-500/20 dark:via-green-500/10 dark:to-transparent text-green-700 dark:text-green-300 border-green-200/50 dark:border-green-500/30',
    purple: 'from-purple-500/10 via-purple-500/5 to-transparent dark:from-purple-500/20 dark:via-purple-500/10 dark:to-transparent text-purple-700 dark:text-purple-300 border-purple-200/50 dark:border-purple-500/30',
  };

  const iconBgClasses = {
    blue: 'from-blue-600 to-blue-500 shadow-lg shadow-blue-500/30',
    orange: 'from-orange-600 to-orange-500 shadow-lg shadow-orange-500/30',
    green: 'from-green-600 to-green-500 shadow-lg shadow-green-500/30',
    purple: 'from-purple-600 to-purple-500 shadow-lg shadow-purple-500/30',
  };

  const trendClasses = {
    blue: 'from-blue-100 to-blue-50 dark:from-blue-500/20 dark:to-blue-500/10 text-blue-700 dark:text-blue-300',
    orange: 'from-orange-100 to-orange-50 dark:from-orange-500/20 dark:to-orange-500/10 text-orange-700 dark:text-orange-300',
    green: 'from-green-100 to-green-50 dark:from-green-500/20 dark:to-green-500/10 text-green-700 dark:text-green-300',
    purple: 'from-purple-100 to-purple-50 dark:from-purple-500/20 dark:to-purple-500/10 text-purple-700 dark:text-purple-300',
  };

  return (
    <div className={`relative overflow-hidden rounded-2xl p-7 border backdrop-blur-xl bg-gradient-to-br ${colorClasses[color]} hover:shadow-2xl hover:scale-105 transition-all duration-500 cursor-pointer group`}>
      {/* Animated background gradient */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]}`}></div>
      </div>
      
      {/* Blur effect */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-current opacity-0 blur-3xl rounded-full group-hover:opacity-5 transition-opacity duration-700"></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className={`p-4 rounded-xl bg-gradient-to-br ${iconBgClasses[color]} group-hover:scale-125 transition-transform duration-500`}>
            <span className="text-3xl block filter group-hover:drop-shadow-xl">{icon}</span>
          </div>
          {trend && (
            <span className={`text-xs font-black px-3 py-1.5 rounded-full bg-gradient-to-r ${trendClasses[color]} ${trend.startsWith('+') ? 'shadow-md shadow-green-500/20' : 'shadow-md shadow-blue-500/20'} transform group-hover:scale-110 transition-all duration-300`}>
              {trend}
            </span>
          )}
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-xs font-bold uppercase tracking-widest mb-1 opacity-75">{label}</p>
        <p className="text-5xl font-black text-gray-950 dark:text-white mb-4 tracking-tight">{value}</p>
        {subtext && (
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-current rounded-full opacity-50"></div>
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">{subtext}</p>
          </div>
        )}
      </div>
    </div>
  );
}
