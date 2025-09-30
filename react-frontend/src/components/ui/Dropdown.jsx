import React, { useState, useRef, useEffect } from 'react';

const Dropdown = ({ 
  trigger, 
  children, 
  position = 'bottom-left',
  className = '',
  onOpen,
  onClose,
  closeOnClickOutside = true,
  closeOnSelect = true
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (closeOnClickOutside) {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setIsOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [closeOnClickOutside]);

  useEffect(() => {
    if (isOpen) {
      onOpen && onOpen();
    } else {
      onClose && onClose();
    }
  }, [isOpen, onOpen, onClose]);

  const positionClasses = {
    'bottom-left': 'top-full left-0 mt-1',
    'bottom-right': 'top-full right-0 mt-1',
    'top-left': 'bottom-full left-0 mb-1',
    'top-right': 'bottom-full right-0 mb-1',
    'left-top': 'right-full top-0 mr-1',
    'left-bottom': 'right-full bottom-0 mr-1',
    'right-top': 'left-full top-0 ml-1',
    'right-bottom': 'left-full bottom-0 ml-1',
  };

  const handleTriggerClick = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = () => {
    if (closeOnSelect) {
      setIsOpen(false);
    }
  };

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      {/* Trigger */}
      <div onClick={handleTriggerClick} className="cursor-pointer">
        {trigger}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`absolute z-50 w-56 bg-white rounded-xl shadow-large border border-gray-100 py-2 ${positionClasses[position]} animate-slide-down`}
        >
          <div onClick={handleItemClick}>
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

// Dropdown Item Component
export const DropdownItem = ({ 
  children, 
  onClick, 
  icon, 
  danger = false,
  disabled = false,
  className = '' 
}) => {
  const baseClasses = 'flex items-center w-full px-4 py-3 text-sm font-medium transition-colors duration-200';
  const stateClasses = disabled 
    ? 'text-gray-400 cursor-not-allowed' 
    : danger 
    ? 'text-red-600 hover:bg-red-50 cursor-pointer' 
    : 'text-gray-700 hover:bg-primary-teaGreen hover:text-primary-black cursor-pointer';

  return (
    <div
      className={`${baseClasses} ${stateClasses} ${className}`}
      onClick={disabled ? undefined : onClick}
    >
      {icon && (
        <span className="mr-3 text-gray-400">
          {icon}
        </span>
      )}
      {children}
    </div>
  );
};

// Dropdown Divider Component
export const DropdownDivider = () => (
  <div className="my-2 border-t border-gray-100"></div>
);

// Dropdown Header Component
export const DropdownHeader = ({ children, className = '' }) => (
  <div className={`px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider ${className}`}>
    {children}
  </div>
);

export default Dropdown;
