import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getCompanyStatus } from '../utils/authUtils';
import Loader from './ui/Loader';
import ApprovalPendingScreen from './ApprovalPendingScreen';

const CompanyRegistrationCheck = ({ children }) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkRegistrationStatus = async () => {
      if (loading) return;
      
      if (!user) {
        navigate('/login');
        return;
      }

      if (user.role !== 'company') {
        navigate('/unauthorized');
        return;
      }

      try {
        // Get company status using utility function
        const companyStatus = getCompanyStatus();
        
        if (companyStatus.shouldRedirectToRegistration) {
          navigate('/company/register');
          return;
        } else if (companyStatus.shouldShowApprovalScreen) {
          // Show approval pending screen
          setIsChecking(false);
          return;
        } else {
          // Company is approved, allow access to dashboard
          setIsChecking(false);
          return;
        }
      } catch (error) {
        console.error('Error checking registration status:', error);
        // On error, redirect to registration as fallback
        navigate('/company/register');
      }
    };

    checkRegistrationStatus();
  }, [user, loading, navigate]);

  if (loading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader />
          <p className="mt-4 text-gray-600">Checking company registration status...</p>
        </div>
      </div>
    );
  }

  // Allow access to dashboard even when registration is pending
  // The dashboard will show a notification banner instead
  return children;
};

export default CompanyRegistrationCheck;
