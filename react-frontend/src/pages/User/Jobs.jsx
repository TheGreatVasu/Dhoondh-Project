import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/ui/SearchBar';
import JobCard from '../../components/ui/JobCard';
import Badge from '../../components/ui/Badge';

const UserJobs = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    type: 'all',
    location: 'all',
    experience: 'all',
    remote: 'all'
  });

  // Mock job data
  const jobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: { min: 120000, max: 150000 },
      postedDate: '2024-01-15',
      description: 'We are looking for an experienced React developer to join our team. You will be responsible for building user-facing features and components.',
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      isRemote: true,
      isUrgent: false,
      experience: '5+ years',
      matchScore: 95
    },
    {
      id: 2,
      title: 'Frontend Engineer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      type: 'Full-time',
      salary: { min: 100000, max: 130000 },
      postedDate: '2024-01-14',
      description: 'Join our growing team as a Frontend Engineer. Work on cutting-edge web applications and user interfaces.',
      skills: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
      isRemote: false,
      isUrgent: true,
      experience: '3+ years',
      matchScore: 87
    },
    {
      id: 3,
      title: 'Full Stack Developer',
      company: 'InnovateLab',
      location: 'Austin, TX',
      type: 'Contract',
      salary: { min: 80, max: 120 },
      postedDate: '2024-01-13',
      description: 'Looking for a versatile full-stack developer to work on various projects and help scale our platform.',
      skills: ['React', 'Node.js', 'MongoDB', 'Docker'],
      isRemote: true,
      isUrgent: false,
      experience: '4+ years',
      matchScore: 92
    },
    {
      id: 4,
      title: 'UI/UX Designer',
      company: 'DesignStudio',
      location: 'Los Angeles, CA',
      type: 'Part-time',
      salary: { min: 60, max: 80 },
      postedDate: '2024-01-12',
      description: 'Create beautiful and intuitive user interfaces for our digital products. Work closely with development teams.',
      skills: ['Figma', 'Sketch', 'Adobe XD', 'Prototyping'],
      isRemote: true,
      isUrgent: false,
      experience: '2+ years',
      matchScore: 78
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      company: 'CloudTech',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: { min: 110000, max: 140000 },
      postedDate: '2024-01-11',
      description: 'Manage and scale our cloud infrastructure. Implement CI/CD pipelines and ensure system reliability.',
      skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      isRemote: false,
      isUrgent: true,
      experience: '4+ years',
      matchScore: 85
    }
  ];

  const filterOptions = {
    type: [
      { value: 'all', label: 'All Types' },
      { value: 'full-time', label: 'Full-time' },
      { value: 'part-time', label: 'Part-time' },
      { value: 'contract', label: 'Contract' },
      { value: 'internship', label: 'Internship' }
    ],
    location: [
      { value: 'all', label: 'All Locations' },
      { value: 'remote', label: 'Remote' },
      { value: 'san-francisco', label: 'San Francisco' },
      { value: 'new-york', label: 'New York' },
      { value: 'austin', label: 'Austin' },
      { value: 'los-angeles', label: 'Los Angeles' },
      { value: 'seattle', label: 'Seattle' }
    ],
    experience: [
      { value: 'all', label: 'All Experience' },
      { value: 'entry', label: 'Entry Level' },
      { value: 'mid', label: 'Mid Level' },
      { value: 'senior', label: 'Senior Level' }
    ]
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = selectedFilters.type === 'all' || 
                       job.type.toLowerCase() === selectedFilters.type;
    
    const matchesLocation = selectedFilters.location === 'all' ||
                           (selectedFilters.location === 'remote' && job.isRemote) ||
                           job.location.toLowerCase().includes(selectedFilters.location.replace('-', ' '));
    
    const matchesExperience = selectedFilters.experience === 'all' ||
                             (selectedFilters.experience === 'entry' && job.experience.includes('2+')) ||
                             (selectedFilters.experience === 'mid' && job.experience.includes('3+')) ||
                             (selectedFilters.experience === 'senior' && job.experience.includes('5+'));
    
    return matchesSearch && matchesType && matchesLocation && matchesExperience;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary-black">Find Your Dream Job</h1>
          <p className="text-gray-600 mt-2">
            Discover opportunities that match your skills and interests
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Badge variant="success" size="lg">
            {filteredJobs.length} jobs found
          </Badge>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-soft">
        <div className="space-y-6">
          {/* Search Bar */}
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search jobs, companies, or skills..."
            className="w-full"
          />

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Type
              </label>
              <select
                value={selectedFilters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-lightGreen focus:border-primary-lightGreen"
              >
                {filterOptions.type.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <select
                value={selectedFilters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-lightGreen focus:border-primary-lightGreen"
              >
                {filterOptions.location.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experience
              </label>
              <select
                value={selectedFilters.experience}
                onChange={(e) => handleFilterChange('experience', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-lightGreen focus:border-primary-lightGreen"
              >
                {filterOptions.experience.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => setSelectedFilters({
                  type: 'all',
                  location: 'all',
                  experience: 'all',
                  remote: 'all'
                })}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-6">
        {filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <JobCard key={job.id} job={job} showMatchScore />
          ))
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('');
                setSelectedFilters({
                  type: 'all',
                  location: 'all',
                  experience: 'all',
                  remote: 'all'
                });
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      {/* Load More */}
      {filteredJobs.length > 0 && (
        <div className="text-center">
          <Button variant="outline" size="lg">
            Load More Jobs
          </Button>
        </div>
      )}
    </div>
  );
};

export default UserJobs;
