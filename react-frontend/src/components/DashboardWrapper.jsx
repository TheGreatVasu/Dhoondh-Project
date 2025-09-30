import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { shouldShowProfileCompletionModal, markProfileAsCompleted } from '../utils/profileUtils';
import ProfileCompletionModal from './ProfileCompletionModal';

const DashboardWrapper = ({ children }) => {
  const { user } = useAuth();
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    console.log('DashboardWrapper - User:', user);
    console.log('DashboardWrapper - User role:', user?.role);
    console.log('DashboardWrapper - User ID:', user?.id);
    
    if (user) {
      const profileCompletedKey = `profileCompleted_${user.role}_${user.id}`;
      const profileCompleted = localStorage.getItem(profileCompletedKey);
      console.log('DashboardWrapper - Profile completed key:', profileCompletedKey);
      console.log('DashboardWrapper - Profile completed value:', profileCompleted);
      
      // For agents, let AgentDashboard handle its own modal
      if (user.role === 'agent') {
        console.log('DashboardWrapper - Agent detected, letting AgentDashboard handle modal');
        return;
      }
      
      // For companies, don't show profile completion modal
      if (user.role === 'company') {
        console.log('DashboardWrapper - Company detected, not showing profile modal');
        return;
      }
    }
    
    const shouldShow = user ? shouldShowProfileCompletionModal(user) : false;
    console.log('DashboardWrapper - shouldShowProfileCompletionModal result:', shouldShow);
    
    // Check if user needs to complete profile
    if (user && shouldShow) {
      console.log('DashboardWrapper - Setting timer to show modal');
      // Show profile completion modal after a short delay
      const timer = setTimeout(() => {
        console.log('DashboardWrapper - Timer fired, showing modal');
        setShowProfileModal(true);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      console.log('DashboardWrapper - Not showing modal - user:', !!user, 'shouldShow:', shouldShow);
    }
  }, [user]);

  // Listen for custom event to force show modal
  useEffect(() => {
    const handleForceModal = () => {
      console.log('DashboardWrapper - Force modal event received');
      setShowProfileModal(true);
    };

    window.addEventListener('forceProfileModal', handleForceModal);
    return () => window.removeEventListener('forceProfileModal', handleForceModal);
  }, []);

  const handleProfileComplete = () => {
    markProfileAsCompleted(user);
    setShowProfileModal(false);
  };

  const handleProfileSkip = () => {
    setShowProfileModal(false);
  };

  return (
    <>
      {children}
      <ProfileCompletionModal
        isOpen={showProfileModal}
        onClose={handleProfileSkip}
        onComplete={handleProfileComplete}
      />
    </>
  );
};

export default DashboardWrapper;
