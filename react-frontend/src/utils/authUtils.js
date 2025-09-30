// Authentication and company status utilities

export const getCompanyStatus = () => {
  const registrationSubmitted = localStorage.getItem('companyRegistrationSubmitted') === 'true';
  const isApproved = localStorage.getItem('companyRegistrationStatus') === 'completed';
  
  if (isApproved) {
    return {
      status: 'approved',
      message: 'Company is approved and active',
      canAccessDashboard: true,
      shouldShowApprovalScreen: false,
      shouldRedirectToRegistration: false
    };
  } else if (registrationSubmitted) {
    return {
      status: 'pending',
      message: 'Company registration is pending approval',
      canAccessDashboard: true,
      shouldShowApprovalScreen: false,
      shouldRedirectToRegistration: false
    };
  } else {
    return {
      status: 'not-registered',
      message: 'Company registration not submitted',
      canAccessDashboard: false,
      shouldShowApprovalScreen: false,
      shouldRedirectToRegistration: true
    };
  }
};

export const clearAllAuthData = () => {
  // Clear authentication data
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  
  // Clear company-specific data
  localStorage.removeItem('companyRegistrationStatus');
  localStorage.removeItem('companyRegistrationSubmitted');
  
  // Clear any other app-specific data
  const keysToRemove = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('app_')) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach(key => localStorage.removeItem(key));
};

export const setCompanyRegistrationSubmitted = () => {
  localStorage.setItem('companyRegistrationSubmitted', 'true');
  localStorage.removeItem('companyRegistrationStatus'); // Remove any previous approval
};

export const setCompanyApproved = () => {
  localStorage.setItem('companyRegistrationStatus', 'completed');
  localStorage.removeItem('companyRegistrationSubmitted'); // No longer pending
};

export const resetCompanyStatus = () => {
  localStorage.removeItem('companyRegistrationStatus');
  localStorage.removeItem('companyRegistrationSubmitted');
};

export const isUserAuthenticated = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!(token && user);
};

export const getUserRole = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  
  try {
    const user = JSON.parse(userStr);
    return user?.role?.toLowerCase();
  } catch (error) {
    console.error('Error parsing user data:', error);
    return null;
  }
};

export const shouldShowApprovalScreen = (userRole) => {
  if (userRole !== 'company') return false;
  
  const companyStatus = getCompanyStatus();
  return companyStatus.shouldShowApprovalScreen;
};

export const getRedirectPath = (userRole) => {
  if (!userRole) return '/login';
  
  const companyStatus = getCompanyStatus();
  
  switch (userRole.toLowerCase()) {
    case 'company':
      if (companyStatus.shouldRedirectToRegistration) {
        return '/company/register';
      } else {
        return '/company/dashboard';
      }
    case 'agent':
      // Check if agent profile is complete
      const isAgentProfileComplete = localStorage.getItem('agentProfileComplete') === 'true';
      return '/agent/dashboard'; // Always go to dashboard, modal logic is handled there
    case 'user':
    default:
      // Check if user profile is complete
      const isProfileComplete = localStorage.getItem('userProfileComplete') === 'true';
      return isProfileComplete ? '/user/dashboard' : '/user/dashboard/form';
  }
};

// For testing purposes - add to browser console
window.getCompanyStatus = getCompanyStatus;
window.clearAllAuthData = clearAllAuthData;
window.setCompanyRegistrationSubmitted = setCompanyRegistrationSubmitted;
window.setCompanyApproved = setCompanyApproved;
window.resetCompanyStatus = resetCompanyStatus;
window.isUserAuthenticated = isUserAuthenticated;
window.getUserRole = getUserRole;
window.shouldShowApprovalScreen = shouldShowApprovalScreen;
window.getRedirectPath = getRedirectPath;
