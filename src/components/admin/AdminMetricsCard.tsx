import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface AdminMetricsCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red';
  subtitle?: string;
}

const AdminMetricsCard: React.FC<AdminMetricsCardProps> = ({
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  color,
  subtitle
}) => {
  const getColorClasses = () => {
    switch (color) {
      case 'blue':
        return 'from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-400';
      case 'green':
        return 'from-green-500/20 to-green-600/20 border-green-500/30 text-green-400';
      case 'purple':
        return 'from-purple-500/20 to-purple-600/20 border-purple-500/30 text-purple-400';
      case 'orange':
        return 'from-orange-500/20 to-orange-600/20 border-orange-500/30 text-orange-400';
      case 'red':
        return 'from-red-500/20 to-red-600/20 border-red-500/30 text-red-400';
      default:
        return 'from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-400';
    }
  };

  const getChangeColor = () => {
    switch (changeType) {
      case 'positive':
        return 'text-green-400';
      case 'negative':
        return 'text-red-400';
      default:
        return 'text-white/60';
    }
  };

  return (
    <div className={`bg-gradient-to-br ${getColorClasses()} border rounded-xl p-3 sm:p-6 hover:scale-105 transition-transform duration-200`}>
      <div className="flex items-center justify-between mb-2 sm:mb-4">
        <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${getColorClasses()} flex items-center justify-center`}>
          <Icon size={16} className="sm:w-6 sm:h-6" />
        </div>
        {change && (
          <span className={`text-xs sm:text-sm font-medium ${getChangeColor()}`}>
            {change}
          </span>
        )}
      </div>
      
      <div>
        <h3 className="text-white/80 text-xs sm:text-sm font-medium mb-1 break-words">{title}</h3>
        <p className="text-lg sm:text-2xl font-bold text-white mb-1 break-words">{value}</p>
        {subtitle && (
          <p className="text-white/50 text-xs break-words">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default AdminMetricsCard;