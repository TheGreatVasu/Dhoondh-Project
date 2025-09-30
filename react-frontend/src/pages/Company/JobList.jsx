import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

const JobList = () => {
  console.log('JobList component is rendering');
  const [jobs] = useState([
    {
      id: 1,
      title: 'Senior React Developer',
      department: 'Engineering',
      location: 'Mumbai',
      jobType: 'Full-time',
      experienceLevel: 'Senior Level',
      salaryMin: 800000,
      salaryMax: 1200000,
      currency: 'INR',
      status: 'Active',
      applicants: 45,
      postedDate: '2024-01-15',
      deadline: '2024-02-15',
      isUrgent: false,
      isRemote: true
    },
    {
      id: 2,
      title: 'Product Manager',
      department: 'Product',
      location: 'Bangalore',
      jobType: 'Full-time',
      experienceLevel: 'Mid Level',
      salaryMin: 1000000,
      salaryMax: 1500000,
      currency: 'INR',
      status: 'Active',
      applicants: 32,
      postedDate: '2024-01-10',
      deadline: '2024-02-10',
      isUrgent: true,
      isRemote: false
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Delhi',
      jobType: 'Contract',
      experienceLevel: 'Mid Level',
      salaryMin: 600000,
      salaryMax: 900000,
      currency: 'INR',
      status: 'Paused',
      applicants: 28,
      postedDate: '2024-01-05',
      deadline: '2024-02-05',
      isUrgent: false,
      isRemote: true
    },
    {
      id: 4,
      title: 'Data Scientist',
      department: 'Analytics',
      location: 'Hyderabad',
      jobType: 'Full-time',
      experienceLevel: 'Senior Level',
      salaryMin: 1200000,
      salaryMax: 1800000,
      currency: 'INR',
      status: 'Draft',
      applicants: 0,
      postedDate: '2024-01-20',
      deadline: '2024-02-20',
      isUrgent: false,
      isRemote: false
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Paused': return 'bg-yellow-100 text-yellow-800';
      case 'Draft': return 'bg-gray-100 text-gray-800';
      case 'Closed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatSalary = (min, max, currency) => {
    const formatNumber = (num) => {
      if (num >= 100000) {
        return `${(num / 100000).toFixed(1)}L`;
      }
      return num.toLocaleString();
    };
    return `${currency} ${formatNumber(min)} - ${formatNumber(max)}`;
  };

  return (
    <div className="space-y-6">
      {/* CRITICAL DEBUG Banner */}
      <div className="bg-red-500 text-white p-6 rounded-lg text-center">
        <h1 className="text-2xl font-bold">🚨 JOB LIST IS RENDERING! 🚨</h1>
        <p className="text-lg">If you can see this RED banner, the component is working!</p>
      </div>
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Postings</h1>
          <p className="text-gray-600">Manage your job postings and track applications</p>
        </div>
        <Link to="/company/jobs/create">
          <Button>Post New Job</Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Total Jobs</div>
          <div className="text-2xl font-bold text-gray-900">{jobs.length}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Active Jobs</div>
          <div className="text-2xl font-bold text-green-600">
            {jobs.filter(job => job.status === 'Active').length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Total Applicants</div>
          <div className="text-2xl font-bold text-blue-600">
            {jobs.reduce((sum, job) => sum + job.applicants, 0)}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Urgent Jobs</div>
          <div className="text-2xl font-bold text-red-600">
            {jobs.filter(job => job.isUrgent).length}
          </div>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">All Job Postings</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Job Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Salary
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applicants
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                          {job.title}
                          {job.isUrgent && (
                            <Badge variant="danger" size="sm">Urgent</Badge>
                          )}
                          {job.isRemote && (
                            <Badge variant="info" size="sm">Remote</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">
                          {job.jobType} • {job.experienceLevel}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {job.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {job.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <Link 
                      to={`/company/applications/${job.id}`}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      {job.applicants} applicants
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(job.status)}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link to={`/company/jobs/${job.id}/edit`}>
                        <Button size="sm" variant="outline">Edit</Button>
                      </Link>
                      <Link to={`/company/applications/${job.id}`}>
                        <Button size="sm">View Applications</Button>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/company/jobs/create">
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-blue-400 hover:bg-blue-50 transition-colors">
              <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <p className="mt-2 text-sm font-medium text-gray-900">Post New Job</p>
              <p className="text-xs text-gray-500">Create a new job posting</p>
            </div>
          </Link>
          <Link to="/company/applications">
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-green-400 hover:bg-green-50 transition-colors">
              <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-2 text-sm font-medium text-gray-900">View All Applications</p>
              <p className="text-xs text-gray-500">Manage candidate applications</p>
            </div>
          </Link>
          <Link to="/company/profile">
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-purple-400 hover:bg-purple-50 transition-colors">
              <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <p className="mt-2 text-sm font-medium text-gray-900">Company Profile</p>
              <p className="text-xs text-gray-500">Update company information</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobList;
