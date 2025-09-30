import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const DarkModeToggle = ({ className = '', size = 'default' }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  // Size variants
  const sizeClasses = {
    sm: {
      container: 'h-5 w-9',
      thumb: 'h-3 w-3',
      icon: 'h-2.5 w-2.5',
      translate: isDarkMode ? 'translate-x-5' : 'translate-x-0.5'
    },
    default: {
      container: 'h-6 w-11',
      thumb: 'h-4 w-4',
      icon: 'h-3 w-3',
      translate: isDarkMode ? 'translate-x-6' : 'translate-x-1'
    },
    lg: {
      container: 'h-7 w-12',
      thumb: 'h-5 w-5',
      icon: 'h-4 w-4',
      translate: isDarkMode ? 'translate-x-6' : 'translate-x-1'
    }
  };

  const currentSize = sizeClasses[size] || sizeClasses.default;

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative inline-flex items-center rounded-full transition-all duration-300 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-primary-lightGreen focus:ring-offset-2 
        dark:focus:ring-offset-gray-800 hover:scale-105 active:scale-95
        ${currentSize.container}
        ${isDarkMode 
          ? 'bg-primary-lightGreen shadow-lg shadow-primary-lightGreen/30' 
          : 'bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500'
        }
        ${className}
      `}
      role="switch"
      aria-checked={isDarkMode}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
    >
      {/* Toggle thumb */}
      <span
        className={`
          inline-block rounded-full bg-white shadow-lg transition-all duration-300 ease-in-out
          ${currentSize.thumb}
          ${currentSize.translate}
          ${isDarkMode ? 'shadow-primary-black/20' : 'shadow-gray-400/50'}
        `}
      />
      
      {/* Sun icon (light mode) */}
      <span className="absolute left-1 top-1/2 transform -translate-y-1/2">
        <svg
          className={`
            transition-all duration-300 ease-in-out
            ${currentSize.icon}
            ${isDarkMode 
              ? 'opacity-0 scale-75 rotate-180' 
              : 'opacity-100 scale-100 rotate-0'
            }
          `}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
            clipRule="evenodd"
          />
        </svg>
      </span>
      
      {/* Moon icon (dark mode) */}
      <span className="absolute right-1 top-1/2 transform -translate-y-1/2">
        <svg
          className={`
            transition-all duration-300 ease-in-out
            ${currentSize.icon}
            ${isDarkMode 
              ? 'opacity-100 scale-100 rotate-0' 
              : 'opacity-0 scale-75 -rotate-180'
            }
          `}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      </span>
    </button>
  );
};

export default DarkModeToggle;
