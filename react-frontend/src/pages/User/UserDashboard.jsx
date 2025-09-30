import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import StatsCard from '../../components/ui/StatsCard';
import JobCard from '../../components/ui/JobCard';
import SearchBar from '../../components/ui/SearchBar';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import Badge from '../../components/ui/Badge';
import ProfileCompletionBanner from '../../components/ProfileCompletionBanner';
import FlowTest from '../../components/FlowTest';
import { useAuth } from '../../hooks/useAuth';

const UserDashboard = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    applications: 24,
    interviews: 8,
    offers: 2,
    profileViews: 156
  });

  const [recentJobs, setRecentJobs] = useState([
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: { min: 120000, max: 150000 },
      postedDate: '2024-01-15',
      description: 'We are looking for an experienced React developer to join our team and help build amazing user experiences...',
      skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'GraphQL'],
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
      description: 'Join our growing team as a Frontend Engineer and work on cutting-edge web applications...',
      skills: ['Vue.js', 'JavaScript', 'CSS', 'HTML', 'SASS'],
      isRemote: false,
      isUrgent: true,
      experience: '3+ years'
    },
    {
      id: 3,
      title: 'Full Stack Developer',
      company: 'InnovateLab',
      location: 'Austin, TX',
      type: 'Contract',
      salary: { min: 80000, max: 100000 },
      postedDate: '2024-01-13',
      description: 'We need a versatile full-stack developer to work on our next-generation platform...',
      skills: ['React', 'Python', 'PostgreSQL', 'Docker', 'Redis'],
      isRemote: true,
      isUrgent: false,
      experience: '4+ years'
    },
    {
      id: 4,
      title: 'UI/UX Designer',
      company: 'DesignStudio',
      location: 'Los Angeles, CA',
      type: 'Full-time',
      salary: { min: 90000, max: 120000 },
      postedDate: '2024-01-12',
      description: 'Create beautiful and intuitive user interfaces for our mobile and web applications...',
      skills: ['Figma', 'Sketch', 'Adobe XD', 'Prototyping', 'User Research'],
      isRemote: true,
      isUrgent: false,
      experience: '3+ years'
    }
  ]);

  const [profileCompletion, setProfileCompletion] = useState(() => {
    const isComplete = localStorage.getItem('userProfileComplete') === 'true';
    return isComplete ? 100 : 25;
  });
  const [recentActivity, setRecentActivity] = useState([
    { id: 1, action: 'Applied to Senior React Developer at TechCorp', time: '2 hours ago', type: 'application' },
    { id: 2, action: 'Profile viewed by 3 recruiters', time: '4 hours ago', type: 'view' },
    { id: 3, action: 'Interview scheduled for Frontend Engineer role', time: '1 day ago', type: 'interview' },
    { id: 4, action: 'New job recommendation: UI/UX Designer', time: '2 days ago', type: 'recommendation' }
  ]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (searchData) => {
    console.log('Search:', searchData);
    // Implement search functionality
  };

  const handleApply = (job) => {
    console.log('Applying to:', job);
    // Implement apply functionality
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-32 bg-gray-200 rounded-2xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
        <div className="h-64 bg-gray-200 rounded-2xl"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 lg:space-y-8 text-gray-900 dark:text-white">
      {/* Profile Completion Banner */}
      <ProfileCompletionBanner />
      
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-lightGreen via-primary-teaGreen to-primary-lightGreen rounded-2xl p-6 lg:p-8 text-primary-black relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <h1 className="text-2xl lg:text-4xl font-bold mb-2">
                {getGreeting()}, {user?.firstName || 'User'}! 👋
              </h1>
              <p className="text-lg lg:text-xl opacity-90 mb-4">
                Ready to find your next opportunity? Let's make today productive!
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/user/jobs">
                  <Button className="bg-primary-black text-white hover:bg-primary-black/90">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Find Jobs
                  </Button>
                </Link>
                <Link to="/user/profile">
                  <Button variant="outline" className="bg-white/20 border-white/30 text-primary-black hover:bg-white/30">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Update Profile
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden lg:block mt-6 lg:mt-0">
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
      </div>

      {/* Profile Completion */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
          <h2 className="text-xl font-bold text-primary-black mb-2 sm:mb-0">Profile Completion</h2>
          <Badge variant="primary" className="self-start sm:self-center">{profileCompletion}%</Badge>
        </div>
        <ProgressBar progress={profileCompletion} color="primary" />
        <p className="text-sm text-gray-600 mt-2 mb-4">
          Complete your profile to increase your chances of getting hired by 40%
        </p>
        <Link to="/user/dashboard/form">
          <Button variant="outline" size="sm">
            {profileCompletion === 100 ? 'Update Profile' : 'Complete Profile'}
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatsCard
          title="Applications Sent"
          value={stats.applications}
          change="12%"
          changeType="positive"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
          color="primary"
        />
        <StatsCard
          title="Interviews"
          value={stats.interviews}
          change="8%"
          changeType="positive"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          }
          color="blue"
        />
        <StatsCard
          title="Job Offers"
          value={stats.offers}
          change="2"
          changeType="positive"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          color="green"
        />
        <StatsCard
          title="Profile Views"
          value={stats.profileViews}
          change="23%"
          changeType="positive"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          }
          color="purple"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
        {/* Left Column - Search and Jobs */}
        <div className="xl:col-span-2 space-y-6">
          {/* Search Section */}
          <div className="card">
            <h2 className="text-xl font-bold text-primary-black mb-4">Find Your Next Job</h2>
            <SearchBar onSearch={handleSearch} />
          </div>

          {/* Recent Jobs */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-2xl font-bold text-primary-black">Recommended Jobs</h2>
              <Link to="/user/jobs">
                <Button variant="outline">
                  View All Jobs
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
              {recentJobs.slice(0, 4).map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onApply={handleApply}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Activity and Quick Actions */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-xl font-bold text-primary-black mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'application' ? 'bg-blue-500' :
                    activity.type === 'view' ? 'bg-green-500' :
                    activity.type === 'interview' ? 'bg-purple-500' :
                    'bg-orange-500'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/user/status" className="block mt-4 text-sm text-primary-lightGreen hover:text-primary-black font-medium">
              View all activity →
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h2 className="text-xl font-bold text-primary-black mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/user/profile" className="block">
                <Button variant="outline" className="w-full h-16 flex-col text-left">
                  <svg className="w-6 h-6 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-sm font-medium">Edit Profile</span>
                </Button>
              </Link>
              <Link to="/user/jobs" className="block">
                <Button variant="outline" className="w-full h-16 flex-col text-left">
                  <svg className="w-6 h-6 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span className="text-sm font-medium">Browse Jobs</span>
                </Button>
              </Link>
              <Link to="/user/status" className="block">
                <Button variant="outline" className="w-full h-16 flex-col text-left">
                  <svg className="w-6 h-6 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-sm font-medium">View Applications</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Tips Card */}
          <div className="card bg-gradient-to-br from-primary-teaGreen/20 to-primary-lightGreen/20">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary-lightGreen rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-primary-black mb-1">Pro Tip</h3>
                <p className="text-sm text-gray-700">
                  Update your skills regularly and keep your profile fresh to get more visibility from recruiters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Test Component - Remove in production */}
      <FlowTest />
    </div>
  );
};

export default UserDashboard;
