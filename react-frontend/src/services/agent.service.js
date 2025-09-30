import api from './api';

const agentService = {
  // Create or update agent profile (tentative path – adjust when backend confirmed)
  createOrUpdateProfile: async (data) => {
    try {
      const response = await api.post('/agent/profile', data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  // Get pending companies
  getPendingCompanies: async () => {
    try {
      const response = await api.get('/agent/companies/pending');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Approve company
  approveCompany: async (companyId) => {
    try {
      const response = await api.put(`/agent/companies/${companyId}/approve`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Reject company
  rejectCompany: async (companyId, reason) => {
    try {
      const response = await api.put(`/agent/companies/${companyId}/reject`, { reason });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get all companies
  getAllCompanies: async () => {
    try {
      const response = await api.get('/agent/companies');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get company details
  getCompanyDetails: async (companyId) => {
    try {
      const response = await api.get(`/agent/companies/${companyId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get all applications
  getAllApplications: async () => {
    try {
      const response = await api.get('/agent/applications');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get reports
  getReports: async (filters = {}) => {
    try {
      const response = await api.get('/agent/reports', { params: filters });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get dashboard stats
  getDashboardStats: async () => {
    try {
      const response = await api.get('/agent/dashboard/stats');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default agentService;
