// Utility functions for company approval management

export const approveCompany = () => {
  localStorage.setItem('companyRegistrationStatus', 'completed');
  localStorage.removeItem('companyRegistrationSubmitted');
  return { success: true, message: 'Company approved successfully' };
};

export const rejectCompany = () => {
  localStorage.removeItem('companyRegistrationStatus');
  localStorage.removeItem('companyRegistrationSubmitted');
  return { success: true, message: 'Company registration rejected' };
};

export const resetCompanyStatus = () => {
  localStorage.removeItem('companyRegistrationStatus');
  localStorage.removeItem('companyRegistrationSubmitted');
  return { success: true, message: 'Company status reset' };
};

export const getCompanyApprovalStatus = () => {
  const isSubmitted = localStorage.getItem('companyRegistrationSubmitted') === 'true';
  const isApproved = localStorage.getItem('companyRegistrationStatus') === 'completed';
  
  if (isApproved) {
    return { status: 'approved', message: 'Company is approved and active' };
  } else if (isSubmitted) {
    return { status: 'pending', message: 'Company registration is pending approval' };
  } else {
    return { status: 'not-submitted', message: 'Company registration not submitted' };
  }
};

// For testing purposes - add these to browser console
window.approveCompany = approveCompany;
window.rejectCompany = rejectCompany;
window.resetCompanyStatus = resetCompanyStatus;
window.getCompanyApprovalStatus = getCompanyApprovalStatus;
