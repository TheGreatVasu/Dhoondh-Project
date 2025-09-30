import React from 'react';

const ProgressBar = ({ 
  progress, 
  size = 'md', 
  color = 'primary', 
  showPercentage = true,
  animated = true,
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-6',
  };

  const colorClasses = {
    primary: 'bg-gradient-to-r from-primary-lightGreen to-primary-teaGreen',
    blue: 'bg-gradient-to-r from-blue-400 to-blue-600',
    green: 'bg-gradient-to-r from-green-400 to-green-600',
    red: 'bg-gradient-to-r from-red-400 to-red-600',
    yellow: 'bg-gradient-to-r from-yellow-400 to-yellow-600',
    purple: 'bg-gradient-to-r from-purple-400 to-purple-600',
  };

  const percentage = Math.min(100, Math.max(0, progress));

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">Progress</span>
        {showPercentage && (
          <span className="text-sm font-medium text-gray-700">{percentage}%</span>
        )}
      </div>
      
      <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
        <div
          className={`${colorClasses[color]} ${sizeClasses[size]} rounded-full transition-all duration-1000 ${
            animated ? 'ease-out' : ''
          }`}
          style={{ width: `${percentage}%` }}
        >
          {animated && (
            <div className="h-full bg-white bg-opacity-30 rounded-full animate-pulse"></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
