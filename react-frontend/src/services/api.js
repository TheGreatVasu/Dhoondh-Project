import axios from 'axios';
import { API_CONFIG, logApiCall, logApiResponse, logApiError } from '../config/apiConfig';
import mockApi from './mockApi';

// Check if we should use mock API
const USE_MOCK_API = process.env.REACT_APP_USE_MOCK_API === 'true' || 
                     process.env.NODE_ENV === 'development';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.DEFAULT_HEADERS,
});

// Mock API wrapper
const mockApiWrapper = {
  async get(url, config) {
    return await mockApi.get(url, config);
  },
  
  async post(url, data, config) {
    return await mockApi.post(url, data, config);
  },
  
  async put(url, data, config) {
    return await mockApi.put(url, data, config);
  },
  
  async delete(url, config) {
    return await mockApi.delete(url, config);
  },
  
  interceptors: {
    request: {
      use: () => {} // No-op for mock
    },
    response: {
      use: () => {} // No-op for mock
    }
  }
};

// Export the appropriate API instance
const apiInstance = USE_MOCK_API ? mockApiWrapper : api;

if (USE_MOCK_API && API_CONFIG.DEBUG) {
  console.log('🔧 Using Mock API for development');
}

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log API calls in development
    logApiCall(config.method, config.url, config.data);
    
    return config;
  },
  (error) => {
    logApiError('REQUEST', 'Unknown', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => {
    // Log successful responses in development
    logApiResponse(response.config.method, response.config.url, response.data);
    return response;
  },
  (error) => {
    // Log errors in development
    logApiError(
      error.config?.method || 'UNKNOWN', 
      error.config?.url || 'Unknown', 
      error
    );
    
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiInstance;
