import React from 'react';
import { Link } from 'react-router-dom';
import Button from './ui/Button';

const ProfileCompletionBanner = () => {
  const isProfileComplete = localStorage.getItem('userProfileComplete') === 'true';
  
  if (isProfileComplete) return null;

  return (
    <div className="bg-gradient-to-r from-primary-lightGreen to-primary-teaGreen rounded-2xl p-6 mb-6 text-primary-black">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2">Complete Your Profile</h3>
          <p className="text-lg opacity-90 mb-4">
            Finish setting up your profile to get personalized job recommendations and increase your chances of getting hired.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/user/dashboard/form">
              <Button className="bg-primary-black text-white hover:bg-primary-black/90">
                Complete Profile
              </Button>
            </Link>
            <Link to="/user/dashboard">
              <Button variant="outline" className="bg-white/20 border-white/30 text-primary-black hover:bg-white/30">
                Skip for Now
              </Button>
            </Link>
          </div>
        </div>
        <div className="hidden lg:block mt-6 lg:mt-0">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCompletionBanner;
