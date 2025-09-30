import api from './api';

const commonService = {
  // Get all jobs (public)
  getPublicJobs: async (filters = {}) => {
    try {
      const response = await api.get('/jobs', { params: filters });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get job details (public)
  getPublicJobDetails: async (jobId) => {
    try {
      const response = await api.get(`/jobs/${jobId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get job categories
  getJobCategories: async () => {
    try {
      const response = await api.get('/jobs/categories');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get job locations
  getJobLocations: async () => {
    try {
      const response = await api.get('/jobs/locations');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Search jobs
  searchJobs: async (searchParams) => {
    try {
      const response = await api.get('/jobs/search', { params: searchParams });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Contact form submission
  submitContactForm: async (contactData) => {
    try {
      const response = await api.post('/contact', contactData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get company details (public)
  getPublicCompanyDetails: async (companyId) => {
    try {
      const response = await api.get(`/companies/${companyId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default commonService;
