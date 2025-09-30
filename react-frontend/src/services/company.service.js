import api from './api';

const companyService = {
  // Check company registration status
  checkRegistrationStatus: async (companyId) => {
    try {
      const response = await api.get(`/company/registration-status/${companyId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Submit company registration
  submitRegistration: async (registrationData) => {
    try {
      const response = await api.post('/company/register', registrationData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update company profile
  updateProfile: async (profileData) => {
    try {
      const response = await api.put('/company/profile', profileData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get company dashboard data
  getDashboardData: async () => {
    try {
      const response = await api.get('/company/dashboard');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Mock function for development - check if company is registered
  mockCheckRegistrationStatus: (user) => {
    // For development purposes, simulate different registration states
    if (user?.role === 'company') {
      const isSubmitted = localStorage.getItem('companyRegistrationSubmitted') === 'true';
      const isApproved = localStorage.getItem('companyRegistrationStatus') === 'completed';
      
      return {
        isRegistered: isApproved,
        isSubmitted: isSubmitted,
        status: isApproved ? 'approved' : isSubmitted ? 'pending' : 'not-submitted',
        message: isApproved 
          ? 'Company is fully registered and approved' 
          : isSubmitted 
          ? 'Company registration is pending approval'
          : 'Company registration not submitted'
      };
    }
    return { isRegistered: false, status: 'not-applicable' };
  },

  // Mock function to simulate registration completion
  mockCompleteRegistration: () => {
    localStorage.setItem('companyRegistrationStatus', 'completed');
    return { success: true, message: 'Registration completed successfully' };
  }
};

export default companyService;