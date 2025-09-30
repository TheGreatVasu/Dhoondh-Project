import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import useScrollToTop from '../../hooks/useScrollToTop';

// Sample dataset (will be replaced by API later)
const SAMPLE_JOBS = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'GreenStack Labs',
    companySize: '200-500',
    location: 'Remote • India',
    type: 'Full-time',
    salaryMin: 22,
    salaryMax: 35,
    postedAt: Date.now() - 6 * 60 * 60 * 1000, // 6 hours ago
    description: 'Build scalable web applications with React and modern frontend technologies.',
    skills: ['React', 'TypeScript', 'Node.js'],
    featured: true,
  },
  {
    id: 2,
    title: 'React Developer',
    company: 'BrightHub',
    companySize: '50-200',
    location: 'Delhi NCR',
    type: 'Hybrid',
    salaryMin: 12,
    salaryMax: 20,
    postedAt: Date.now() - 30 * 60 * 60 * 1000, // 30 hours ago
    description: 'Create beautiful user interfaces and enhance user experience.',
    skills: ['React', 'JavaScript', 'CSS'],
    featured: false,
  },
  {
    id: 3,
    title: 'UI Engineer',
    company: 'Dhoondh',
    companySize: '10-50',
    location: 'Remote',
    type: 'Contract',
    salaryMin: 10,
    salaryMax: 18,
    postedAt: Date.now() - 2 * 60 * 60 * 1000, // 2 hours ago
    description: 'Design and implement user interfaces for our growing platform.',
    skills: ['UI/UX', 'Figma', 'React'],
    featured: true,
  },
  {
    id: 4,
    title: 'Full-Stack Engineer',
    company: 'Healthly',
    companySize: '500+',
    location: 'Bengaluru',
    type: 'Full-time',
    salaryMin: 18,
    salaryMax: 28,
    postedAt: Date.now() - 50 * 60 * 60 * 1000,
    description: 'Develop end-to-end solutions for healthcare applications.',
    skills: ['React', 'Python', 'PostgreSQL'],
    featured: false,
  },
  {
    id: 5,
    title: 'Frontend Developer',
    company: 'TechCorp',
    companySize: '200-500',
    location: 'Mumbai',
    type: 'Full-time',
    salaryMin: 15,
    salaryMax: 25,
    postedAt: Date.now() - 12 * 60 * 60 * 1000,
    description: 'Join our team to build innovative web solutions.',
    skills: ['Vue.js', 'JavaScript', 'SASS'],
    featured: false,
  },
  {
    id: 6,
    title: 'Senior UI/UX Developer',
    company: 'DesignStudio',
    companySize: '10-50',
    location: 'Remote',
    type: 'Contract',
    salaryMin: 20,
    salaryMax: 30,
    postedAt: Date.now() - 4 * 60 * 60 * 1000,
    description: 'Lead design system development and user experience improvements.',
    skills: ['React', 'Figma', 'Design Systems'],
    featured: true,
  },
];

const COMPANY_SIZES = ['10-50', '50-200', '200-500', '500+'];
const TYPES = ['Full-time', 'Contract', 'Hybrid', 'Internship'];

export default function JobsList() {
  // Scroll to top when component mounts
  useScrollToTop();
  
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [query, setQuery] = useState('');
  const [size, setSize] = useState('');
  const [type, setType] = useState('');
  const [minSalary, setMinSalary] = useState(5);
  const [maxSalary, setMaxSalary] = useState(40);
  const [timeWindow, setTimeWindow] = useState('24h'); // 24h | 7d | 30d | any
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const now = Date.now();
    const windowMs = timeWindow === 'any' ? Infinity : (
      timeWindow === '24h' ? 24 * 60 * 60 * 1000 :
      timeWindow === '7d' ? 7 * 24 * 60 * 60 * 1000 :
      30 * 24 * 60 * 60 * 1000
    );
    return SAMPLE_JOBS.filter((j) => {
      if (windowMs !== Infinity && now - j.postedAt > windowMs) return false;
      if (size && j.companySize !== size) return false;
      if (type && j.type !== type) return false;
      if (j.salaryMax > 0 && j.salaryMax > maxSalary) return false;
      if (j.salaryMin < minSalary) return false;
      if (query) {
        const q = query.toLowerCase();
        const text = `${j.title} ${j.company} ${j.location} ${j.type}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [query, size, type, minSalary, maxSalary, timeWindow]);

  const resetFilters = () => {
    setQuery('');
    setSize('');
    setType('');
    setMinSalary(5);
    setMaxSalary(40);
    setTimeWindow('24h');
  };

  const handleView = (id) => {
    if (token && user) {
      navigate(`/jobs/${id}`);
    } else {
      navigate('/login');
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const featuredJobs = filtered.filter(job => job.featured);
  const regularJobs = filtered.filter(job => !job.featured);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-primary-teaGreen/5 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 md:pt-24 pb-12">
        {/* Background decorations */}
        <div className="absolute -top-20 -right-20 h-64 w-64 md:h-96 md:w-96 rounded-full bg-primary-teaGreen/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-16 -left-16 h-64 w-64 md:h-96 md:w-96 rounded-full bg-primary-lightGreen/15 blur-3xl animate-pulse" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary-black mb-4 leading-tight">
              Find Your <span className="text-primary-teaGreen">Dream Job</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover amazing opportunities with top companies. Smart search, verified profiles, and real-time updates.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="relative">
              <input
                className="w-full rounded-2xl border border-gray-200 px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-primary-lightGreen focus:border-transparent shadow-lg"
                placeholder="Search jobs, companies, or locations..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Filter Toggle */}
          <div className="flex justify-center mb-6">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
              </svg>
              Filters
            </Button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="max-w-4xl mx-auto mb-8">
              <div className="rounded-2xl bg-white/90 backdrop-blur border border-gray-100 p-6 shadow-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Size</label>
                    <select
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-lightGreen"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                    >
                      <option value="">Any Size</option>
                      {COMPANY_SIZES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                    <select
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-lightGreen"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                    >
                      <option value="">Any Type</option>
                      {TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Min Salary: ₹{minSalary}L</label>
                    <input 
                      type="range" 
                      min="5" 
                      max={maxSalary} 
                      value={minSalary} 
                      onChange={(e) => setMinSalary(Number(e.target.value))} 
                      className="w-full" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Max Salary: ₹{maxSalary}L</label>
                    <input 
                      type="range" 
                      min={minSalary} 
                      max="40" 
                      value={maxSalary} 
                      onChange={(e) => setMaxSalary(Number(e.target.value))} 
                      className="w-full" 
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: '24h', label: '24h' },
                      { id: '7d', label: '7d' },
                      { id: '30d', label: '30d' },
                      { id: 'any', label: 'Any' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setTimeWindow(opt.id)}
                        className={`px-3 py-1.5 rounded-full border text-sm transition ${
                          timeWindow === opt.id 
                            ? 'bg-primary-teaGreen/60 border-primary-lightGreen text-primary-black' 
                            : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" onClick={resetFilters}>
                    Reset Filters
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results Section */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-16">
            <div className="mb-6 sm:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-black mb-3">
                {filtered.length} Job{filtered.length !== 1 ? 's' : ''} Found
              </h2>
              <p className="text-lg text-gray-600">Showing results for your search</p>
            </div>
            {filtered.length > 0 && (
              <div className="flex items-center gap-3 text-sm text-gray-500 bg-white/50 px-4 py-2 rounded-full">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Updated just now</span>
              </div>
            )}
          </div>

          {/* Featured Jobs */}
          {featuredJobs.length > 0 && (
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-primary-black mb-8 flex items-center gap-3">
                <span className="w-3 h-3 bg-primary-lightGreen rounded-full"></span>
                Featured Jobs
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredJobs.map((job) => (
                  <div key={job.id} className="group relative rounded-2xl bg-white/90 backdrop-blur border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-primary-teaGreen/20 text-primary-black text-xs font-medium rounded-full">
                            Featured
                          </span>
                          <span className="text-sm text-gray-500">{formatTimeAgo(job.postedAt)}</span>
                        </div>
                        <h4 className="text-xl font-bold text-primary-black mb-1">{job.title}</h4>
                        <p className="text-gray-600 mb-2">{job.company} • {job.location} • {job.type}</p>
                        <p className="text-sm text-gray-700 mb-3">{job.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {job.skills.map((skill, idx) => (
                            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-primary-black">
                        ₹{job.salaryMin}L - ₹{job.salaryMax}L
                      </div>
                      <Button 
                        size="sm" 
                        onClick={() => handleView(job.id)}
                        className="group-hover:bg-primary-lightGreen group-hover:text-primary-black transition-colors"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Regular Jobs */}
          {regularJobs.length > 0 && (
            <div>
              {featuredJobs.length > 0 && (
                <h3 className="text-2xl font-bold text-primary-black mb-8 flex items-center gap-3">
                  <span className="w-3 h-3 bg-primary-teaGreen rounded-full"></span>
                  All Jobs
                </h3>
              )}
              <div className="grid grid-cols-1 gap-6">
                {regularJobs.map((job) => (
                  <div key={job.id} className="group rounded-xl bg-white/80 backdrop-blur border border-gray-100 p-4 md:p-6 hover:bg-primary-teaGreen/10 hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-lg font-bold text-primary-black">{job.title}</h4>
                          <span className="text-sm text-gray-500">{formatTimeAgo(job.postedAt)}</span>
                        </div>
                        <p className="text-gray-600 mb-2">{job.company} • {job.location} • {job.type}</p>
                        <p className="text-sm text-gray-700 mb-3">{job.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {job.skills.slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                              {skill}
                            </span>
                          ))}
                          {job.skills.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                              +{job.skills.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col md:items-end gap-2">
                        <div className="text-lg font-bold text-primary-black">
                          ₹{job.salaryMin}L - ₹{job.salaryMax}L
                        </div>
                        <Button 
                          size="sm" 
                          onClick={() => handleView(job.id)}
                          className="w-full md:w-auto group-hover:bg-primary-lightGreen group-hover:text-primary-black transition-colors"
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="w-32 h-32 mx-auto mb-8 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No jobs found</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">Try adjusting your search criteria or filters to find more opportunities</p>
              <Button onClick={resetFilters} size="lg" className="px-8 py-3">
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}


