import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const DarkModeToggle = ({ className = '', size = 'default' }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  // Size variants
  const sizeClasses = {
    sm: {
      container: 'h-7 w-24',
      thumb: 'h-5 w-5',
      icon: 'h-3.5 w-3.5',
      translate: isDarkMode ? 'translate-x-[64px]' : 'translate-x-1'
    },
    default: {
      container: 'h-9 w-28',
      thumb: 'h-7 w-7',
      icon: 'h-4 w-4',
      translate: isDarkMode ? 'translate-x-[76px]' : 'translate-x-1'
    },
    lg: {
      container: 'h-10 w-32',
      thumb: 'h-8 w-8',
      icon: 'h-5 w-5',
      translate: isDarkMode ? 'translate-x-[96px]' : 'translate-x-1'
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
        ${
          isDarkMode
            ? 'bg-gradient-to-r from-indigo-500/30 to-sky-400/30 shadow-lg shadow-primary-lightGreen/20'
            : 'bg-gradient-to-r from-rose-500/20 to-orange-400/20 dark:from-gray-500/40 dark:to-gray-600/40'
        }
        ${className}
      `}
      role="switch"
      aria-checked={isDarkMode}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
    >
      {/* Labels */}
      <div className="absolute inset-0 px-2 flex items-center justify-between pointer-events-none select-none">
        <span
          className={`text-[10px] font-semibold tracking-wide ${
            isDarkMode ? 'text-gray-300 opacity-60' : 'text-gray-800 opacity-100'
          }`}
        >
          Light
        </span>
        <span
          className={`text-[10px] font-semibold tracking-wide ${
            isDarkMode ? 'text-white opacity-100' : 'text-gray-500 opacity-60'
          }`}
        >
          Dark
        </span>
      </div>
      {/* Toggle thumb with centered icon */}
      <span
        className={`
          inline-flex items-center justify-center rounded-full bg-white shadow-lg transition-all duration-300 ease-in-out relative
          ${currentSize.thumb}
          ${currentSize.translate}
          ${isDarkMode ? 'shadow-primary-black/20' : 'shadow-gray-400/50'}
        `}
      >
        <span className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {/* Sun icon (light mode) */}
          <svg
            className={`
              transition-all duration-300 ease-in-out
              ${currentSize.icon}
              ${isDarkMode ? 'opacity-0 scale-75 rotate-180' : 'opacity-100 scale-100 rotate-0'}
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
          {/* Moon icon (dark mode) */}
          <svg
            className={`
              transition-all duration-300 ease-in-out absolute
              ${currentSize.icon}
              ${isDarkMode ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-75 -rotate-180'}
            `}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        </span>
      </span>
    </button>
  );
};

export default DarkModeToggle;
