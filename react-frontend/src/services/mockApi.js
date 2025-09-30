// Mock API service for development without backend
import { API_CONFIG } from '../config/apiConfig';

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data storage
const mockStorage = {
  users: [
    {
      id: 1,
      firstName: 'User',
      lastName: 'Demo',
      email: 'User@example.com',
      phone: '+1234567890',
      role: 'user',
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      firstName: 'Agent',
      lastName: 'Recruiter',
      email: 'Agent@example.com',
      phone: '+1234567891',
      role: 'agent',
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      firstName: 'Company',
      lastName: 'Admin',
      email: 'Company@example.com',
      phone: '+1234567892',
      role: 'company',
      isVerified: true,
      createdAt: new Date().toISOString()
    }
  ],
  companies: [],
  jobs: [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: { min: 120000, max: 150000 },
      postedDate: '2024-01-15',
      description: 'We are looking for an experienced React developer to join our team...',
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      isRemote: true,
      isUrgent: false,
      experience: '5+ years'
    },
    {
      id: 2,
      title: 'Frontend Engineer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      type: 'Full-time',
      salary: { min: 100000, max: 130000 },
      postedDate: '2024-01-14',
      description: 'Join our growing team as a Frontend Engineer...',
      skills: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
      isRemote: false,
      isUrgent: true,
      experience: '3+ years'
    }
  ],
  applications: [],
  tokens: new Map()
};

// Mock API responses
const mockApi = {
  // Auth endpoints
  async post(url, data) {
    await delay(500); // Simulate network delay
    
    if (API_CONFIG.DEBUG) {
      console.log(`[MOCK API] POST ${url}`, data);
    }

    switch (url) {
      case '/auth/register':
        return this.handleRegister(data);
      
      case '/auth/login':
        return this.handleLogin(data);
      
      case '/auth/verify-otp':
        return this.handleVerifyOTP(data);
      
      case '/auth/setup-password':
        return this.handleSetupPassword(data);
      
      case '/auth/forgot-password':
        return this.handleForgotPassword(data);
      
      case '/auth/reset-password':
        return this.handleResetPassword(data);
      
      case '/auth/me':
        return this.handleGetMe();
      
      default:
        throw new Error(`Mock API: Endpoint ${url} not implemented`);
    }
  },

  async get(url) {
    await delay(300);
    
    if (API_CONFIG.DEBUG) {
      console.log(`[MOCK API] GET ${url}`);
    }

    switch (url) {
      case '/auth/me':
        return this.handleGetMe();
      
      case '/health':
        return { data: { status: 'ok', message: 'Mock API is running' } };
      
      case '/jobs':
        return { data: mockStorage.jobs };
      
      case '/companies':
        return { data: mockStorage.companies };
      
      default:
        throw new Error(`Mock API: Endpoint ${url} not implemented`);
    }
  },

  // Auth handlers
  handleRegister(data) {
    const { email, firstName, lastName, phone, role } = data;
    
    // Check if user already exists
    const existingUser = mockStorage.users.find(user => user.email === email);
    if (existingUser) {
      throw { response: { status: 409, data: { message: 'Email already exists' } } };
    }
    
    // Create new user
    const newUser = {
      id: mockStorage.users.length + 1,
      firstName,
      lastName,
      email,
      phone,
      role,
      isVerified: false,
      createdAt: new Date().toISOString()
    };
    
    mockStorage.users.push(newUser);
    
    // Generate mock OTP
    const otp = '123456';
    
    return {
      data: {
        message: 'Registration successful. Please verify your email.',
        user: newUser,
        otp: otp // In real app, this would be sent via email
      }
    };
  },

  handleLogin(data) {
    const { email, password } = data;
    
    const user = mockStorage.users.find(u => u.email === email);
    if (!user) {
      throw { response: { status: 401, data: { message: 'Invalid credentials' } } };
    }
    
    // Check password - for mock purposes, accept "Password" for all users
    if (password !== 'Password') {
      throw { response: { status: 401, data: { message: 'Invalid credentials' } } };
    }
    
    // Generate mock token
    const token = `mock_token_${Date.now()}`;
    mockStorage.tokens.set(token, user);
    
    return {
      data: {
        token,
        // ensure role present and normalized
        user: { ...user, role: (user.role || 'user').toLowerCase() },
        message: 'Login successful'
      }
    };
  },

  handleVerifyOTP(data) {
    const { email, otp } = data;
    
    if (otp !== '123456') {
      throw { response: { status: 400, data: { message: 'Invalid OTP' } } };
    }
    
    const user = mockStorage.users.find(u => u.email === email);
    if (user) {
      user.isVerified = true;
    }
    
    return {
      data: {
        message: 'OTP verified successfully',
        user
      }
    };
  },

  handleSetupPassword(data) {
    const { email, password } = data;
    
    // For mock purposes, accept "Password" as the password
    if (password !== 'Password') {
      throw { response: { status: 400, data: { message: 'Password must be "Password"' } } };
    }
    
    // For mock purposes, create a user if they don't exist
    let user = mockStorage.users.find(u => u.email === email);
    if (!user) {
      // Create a new user for demo purposes
      user = {
        id: mockStorage.users.length + 1,
        firstName: 'Demo',
        lastName: 'User',
        email: email,
        phone: '+1234567890',
        role: 'user',
        isVerified: true,
        createdAt: new Date().toISOString()
      };
      mockStorage.users.push(user);
    }
    
    // Generate mock token
    const token = `mock_token_${Date.now()}`;
    mockStorage.tokens.set(token, user);
    
    return {
      data: {
        token,
        user,
        message: 'Password setup successful'
      }
    };
  },

  handleForgotPassword(data) {
    const { email } = data;
    
    const user = mockStorage.users.find(u => u.email === email);
    if (!user) {
      throw { response: { status: 404, data: { message: 'User not found' } } };
    }
    
    return {
      data: {
        message: 'Password reset email sent',
        otp: '123456' // Mock OTP for testing
      }
    };
  },

  handleResetPassword(data) {
    const { email, otp, newPassword } = data;
    
    if (otp !== '123456') {
      throw { response: { status: 400, data: { message: 'Invalid OTP' } } };
    }
    
    const user = mockStorage.users.find(u => u.email === email);
    if (!user) {
      throw { response: { status: 404, data: { message: 'User not found' } } };
    }
    
    return {
      data: {
        message: 'Password reset successful'
      }
    };
  },

  handleGetMe() {
    // Normally, backend decodes the token and returns the associated user.
    // For the mock, read token from localStorage and look it up in tokens map.
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    let userFromToken = token ? mockStorage.tokens.get(token) : null;

    // If no token found, try to get user from localStorage (fallback)
    if (!userFromToken) {
      const storedUser = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
      if (storedUser) {
        try {
          userFromToken = JSON.parse(storedUser);
        } catch (e) {
          console.error('Error parsing stored user:', e);
        }
      }
    }

    // Final fallback to first user (for legacy behavior) if token lookup fails
    if (!userFromToken) {
      userFromToken = mockStorage.users[0];
      if (!userFromToken) {
        userFromToken = {
          id: 1,
          firstName: 'Demo',
          lastName: 'User',
          email: 'demo@example.com',
          phone: '+1234567890',
          role: 'user',
          isVerified: true,
          createdAt: new Date().toISOString()
        };
        mockStorage.users.push(userFromToken);
      }
    }

    return {
      data: userFromToken
    };
  }
};

export default mockApi;
