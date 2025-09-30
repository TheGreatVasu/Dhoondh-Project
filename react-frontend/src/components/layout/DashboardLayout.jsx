import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';
import Dropdown, { DropdownItem, DropdownDivider } from '../ui/Dropdown';
import NotificationDropdown from '../ui/NotificationDropdown';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Job Application',
      message: 'John Doe applied for Senior React Developer position',
      type: 'application',
      read: false,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 2,
      title: 'Interview Scheduled',
      message: 'Interview with Sarah Wilson scheduled for tomorrow at 2 PM',
      type: 'interview',
      read: false,
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 3,
      title: 'New Job Posted',
      message: 'Frontend Developer position at TechCorp is now live',
      type: 'job',
      read: true,
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 4,
      title: 'Profile Update Required',
      message: 'Please update your profile information to get better matches',
      type: 'system',
      read: false,
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 5,
      title: 'Message Received',
      message: 'You have a new message from HR Manager at ABC Corp',
      type: 'message',
      read: true,
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
    }
  ]);

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
  };

  const handleMarkAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleDeleteNotification = (notificationId) => {
    setNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/dashboard')) return 'Dashboard';
    if (path.includes('/jobs')) return 'Find Jobs';
    if (path.includes('/applications')) return 'Applications';
    if (path.includes('/profile')) return 'Profile';
    if (path.includes('/company')) return 'Company';
    if (path.includes('/agent')) return 'Agent';
    return 'Dashboard';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-teaGreen/5 dark:from-gray-900 dark:via-gray-800 dark:to-primary-teaGreen/10 transition-colors duration-300">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col lg:ml-64 min-h-screen">
          {/* Top Bar */}
          <header className={`bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-soft px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-40 transition-all duration-300 ${
            isScrolled ? 'shadow-lg' : 'shadow-soft'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center flex-1 min-w-0">
                {/* Mobile menu button */}
                <button
                  type="button"
                  className="p-2 text-gray-500 hover:text-primary-lightGreen lg:hidden transition-all duration-300 flex-shrink-0 rounded-xl hover:bg-primary-teaGreen/20"
                  onClick={() => setSidebarOpen(true)}
                >
                  <span className="sr-only">Open sidebar</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  </svg>
                </button>
                
                {/* Page title and breadcrumb */}
                <div className="ml-2 lg:ml-0 min-w-0 flex-1">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold gradient-text truncate">
                    {getPageTitle()}
                  </h1>
                  <p className="text-sm text-gray-600 mt-1 hidden sm:block">
                    Welcome back, {user?.firstName || 'User'}! Here's what's happening today.
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
                {/* Search button (mobile) */}
                <button className="p-2 text-gray-500 hover:text-primary-lightGreen lg:hidden transition-all duration-300 rounded-xl hover:bg-primary-teaGreen/20">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>

                      {/* Notifications */}
                      <button 
                        onClick={() => setNotificationsOpen(!notificationsOpen)}
                        className="relative p-2 text-gray-500 hover:text-primary-black focus:outline-none rounded-xl transition-all duration-300 hover:bg-primary-teaGreen/20 group" 
                        aria-label="Notifications"
                      >
                        <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold animate-pulse">
                          {notifications.filter(n => !n.read).length}
                        </span>
                      </button>

                {/* User menu */}
                <Dropdown
                  trigger={
                    <button className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-primary-black focus:outline-none rounded-xl p-2 hover:bg-primary-teaGreen/10 transition-all duration-300 group">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary-lightGreen to-primary-teaGreen rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                        <span className="text-primary-black font-semibold text-sm sm:text-base">
                          {user?.firstName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                        </span>
                      </div>
                      <div className="hidden sm:block text-left">
                        <div className="font-medium text-sm sm:text-base">{user?.firstName || user?.email}</div>
                        <div className="text-xs text-gray-500 capitalize">{user?.role}</div>
                      </div>
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  }
                  position="bottom-right"
                >
                  <DropdownItem>
                    <Link to="/user/profile" className="w-full flex items-center space-x-2">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>Profile</span>
                    </Link>
                  </DropdownItem>
                  <DropdownItem>
                    <Link to="/user/settings" className="w-full flex items-center space-x-2">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Settings</span>
                    </Link>
                  </DropdownItem>
                  <DropdownDivider />
                  <DropdownItem onClick={handleLogout} danger>
                    <div className="flex items-center space-x-2">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Logout</span>
                    </div>
                  </DropdownItem>
                </Dropdown>

                {/* Back to main site */}
                <Link to="/" className="hidden lg:block">
                  <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to main site
                  </Button>
                </Link>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-4 sm:p-6 lg:p-8">
              <Outlet />
            </div>
          </main>
        </div>
      </div>

      {/* Notification Dropdown */}
      <NotificationDropdown
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkAsRead}
        onDeleteNotification={handleDeleteNotification}
      />
    </div>
  );
};

export default DashboardLayout;
