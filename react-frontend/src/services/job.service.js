import api from './api';

// Mock job data - in a real app, this would come from an API
const mockJobs = {
  1: {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'GreenStack Labs',
    location: 'Remote • India',
    type: 'Full-time',
    salary: '₹22L – ₹35L CTC',
    experience: '5+ years',
    description: 'We are looking for a Senior Frontend Engineer to build delightful web experiences. You will lead projects, mentor developers and collaborate closely with design and product.',
    skills: ['React', 'TypeScript', 'Node.js', 'CSS', 'JavaScript'],
    requirements: [
      '5+ years of frontend experience (React preferred)',
      'Strong HTML/CSS/JS fundamentals',
      'Experience with state management and REST/GraphQL',
      'Understanding of performance and accessibility',
    ],
    process: [
      'Intro chat (20 min)',
      'Technical interview + pair programming',
      'System design + product walkthrough',
      'Final culture fit chat',
      'Offer',
    ],
    contact: {
      email: 'careers@greenstack.example',
      recruiter: 'Ayesha Khan',
    },
  },
  2: {
    id: 2,
    title: 'Frontend Engineer',
    company: 'Dhoondh',
    location: 'Remote',
    type: 'Full-time',
    salary: '₹15L – ₹25L CTC',
    experience: '3+ years',
    description: 'Join our growing team as a Frontend Engineer...',
    skills: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
    requirements: [
      '3+ years of frontend experience',
      'Strong JavaScript fundamentals',
      'Experience with modern frameworks',
    ],
    process: [
      'Initial screening',
      'Technical interview',
      'Final interview',
      'Offer',
    ],
    contact: {
      email: 'operations@dhoondh.in',
      recruiter: 'HR Team',
    },
  }
};

const jobService = {
  // Get job by ID
  getJobById: async (jobId) => {
    try {
      // In a real app, this would be an API call
      // const response = await api.get(`/jobs/${jobId}`);
      // return response.data;
      
      // For now, return mock data
      const job = mockJobs[jobId];
      if (!job) {
        throw new Error('Job not found');
      }
      return job;
    } catch (error) {
      console.error('Error fetching job:', error);
      throw error;
    }
  },

  // Submit job application
  submitApplication: async (jobId, applicationData) => {
    try {
      // In a real app, this would be an API call
      // const response = await api.post(`/jobs/${jobId}/apply`, applicationData);
      // return response.data;
      
      // For now, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: true,
        applicationId: `app_${Date.now()}`,
        message: 'Application submitted successfully'
      };
    } catch (error) {
      console.error('Error submitting application:', error);
      throw error;
    }
  },

  // Get user's applications
  getUserApplications: async () => {
    try {
      // In a real app, this would be an API call
      // const response = await api.get('/applications');
      // return response.data;
      
      // For now, return mock data
      return [];
    } catch (error) {
      console.error('Error fetching applications:', error);
      throw error;
    }
  }
};

export default jobService;
