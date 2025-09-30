import api from './api';

const authService = {
  // Login user
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      
      // Handle network errors
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        throw new Error('Unable to connect to server. Please check if the backend is running.');
      }
      
      // Handle timeout errors
      if (error.code === 'ECONNABORTED') {
        throw new Error('Request timeout. Please try again.');
      }
      
      // Handle HTTP errors
      if (error.response) {
        const { status, data } = error.response;
        if (status === 401) {
          throw new Error('Invalid credentials. Please check your email and password.');
        } else if (status === 404) {
          throw new Error('User not found. Please check your credentials.');
        } else if (status >= 500) {
          throw new Error('Server error. Please try again later.');
        }
        throw new Error(data.message || 'Login failed');
      }
      
      throw new Error('Login failed. Please try again.');
    }
  },

  // Register user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      console.error('Registration error:', error);
      
      // Handle network errors
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        throw new Error('Unable to connect to server. Please check if the backend is running.');
      }
      
      // Handle timeout errors
      if (error.code === 'ECONNABORTED') {
        throw new Error('Request timeout. Please try again.');
      }
      
      // Handle HTTP errors
      if (error.response) {
        const { status, data } = error.response;
        if (status === 400) {
          throw new Error(data.message || 'Invalid registration data');
        } else if (status === 409) {
          throw new Error('Email already exists');
        } else if (status >= 500) {
          throw new Error('Server error. Please try again later.');
        }
        throw new Error(data.message || 'Registration failed');
      }
      
      throw new Error('Registration failed. Please try again.');
    }
  },

  // Get current user
  getMe: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Verify OTP
  verifyOTP: async (otpData) => {
    try {
      const response = await api.post('/auth/verify-otp', otpData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Setup password
  setupPassword: async (passwordData) => {
    try {
      const response = await api.post('/auth/setup-password', passwordData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Forgot password
  forgotPassword: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Reset password
  resetPassword: async (resetData) => {
    try {
      const response = await api.post('/auth/reset-password', resetData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Logout (client-side only)
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

export default authService;
