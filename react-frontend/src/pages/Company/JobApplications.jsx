import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';

const JobApplications = () => {
  console.log('JobApplications component is rendering');
  const [applications] = useState([
    {
      id: 1,
      jobTitle: 'Senior React Developer',
      candidate: {
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+91 98765 43210',
        experience: '5 years',
        location: 'Mumbai',
        avatar: null
      },
      status: 'Applied',
      appliedDate: '2024-01-20',
      resume: 'john_doe_resume.pdf',
      coverLetter: 'I am very interested in this position...',
      skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
      education: 'B.Tech Computer Science',
      currentCompany: 'TechCorp Pvt Ltd',
      expectedSalary: '₹10,00,000',
      noticePeriod: '30 days'
    },
    {
      id: 2,
      jobTitle: 'Senior React Developer',
      candidate: {
        name: 'Jane Smith',
        email: 'jane.smith@email.com',
        phone: '+91 98765 43211',
        experience: '6 years',
        location: 'Bangalore',
        avatar: null
      },
      status: 'Screening',
      appliedDate: '2024-01-19',
      resume: 'jane_smith_resume.pdf',
      coverLetter: 'I have extensive experience in React development...',
      skills: ['React', 'Redux', 'JavaScript', 'Docker'],
      education: 'M.Tech Computer Science',
      currentCompany: 'StartupXYZ',
      expectedSalary: '₹12,00,000',
      noticePeriod: '15 days'
    },
    {
      id: 3,
      jobTitle: 'Product Manager',
      candidate: {
        name: 'Mike Johnson',
        email: 'mike.johnson@email.com',
        phone: '+91 98765 43212',
        experience: '4 years',
        location: 'Delhi',
        avatar: null
      },
      status: 'Interview',
      appliedDate: '2024-01-18',
      resume: 'mike_johnson_resume.pdf',
      coverLetter: 'I am passionate about product management...',
      skills: ['Product Management', 'Agile', 'Analytics', 'Figma'],
      education: 'MBA Marketing',
      currentCompany: 'ProductCo',
      expectedSalary: '₹15,00,000',
      noticePeriod: '45 days'
    },
    {
      id: 4,
      jobTitle: 'UI/UX Designer',
      candidate: {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@email.com',
        phone: '+91 98765 43213',
        experience: '3 years',
        location: 'Hyderabad',
        avatar: null
      },
      status: 'Offer',
      appliedDate: '2024-01-17',
      resume: 'sarah_wilson_resume.pdf',
      coverLetter: 'I love creating beautiful user experiences...',
      skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
      education: 'B.Des Graphic Design',
      currentCompany: 'DesignStudio',
      expectedSalary: '₹8,00,000',
      noticePeriod: '20 days'
    },
    {
      id: 5,
      jobTitle: 'Data Scientist',
      candidate: {
        name: 'David Brown',
        email: 'david.brown@email.com',
        phone: '+91 98765 43214',
        experience: '7 years',
        location: 'Pune',
        avatar: null
      },
      status: 'Rejected',
      appliedDate: '2024-01-16',
      resume: 'david_brown_resume.pdf',
      coverLetter: 'I have strong background in machine learning...',
      skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
      education: 'PhD Data Science',
      currentCompany: 'DataCorp',
      expectedSalary: '₹18,00,000',
      noticePeriod: '60 days'
    }
  ]);

  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedJob, setSelectedJob] = useState('All');

  const statusOptions = ['All', 'Applied', 'Screening', 'Interview', 'Offer', 'Rejected'];
  const jobOptions = ['All', 'Senior React Developer', 'Product Manager', 'UI/UX Designer', 'Data Scientist'];

  const filteredApplications = applications.filter(app => {
    const statusMatch = selectedStatus === 'All' || app.status === selectedStatus;
    const jobMatch = selectedJob === 'All' || app.jobTitle === selectedJob;
    return statusMatch && jobMatch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return 'bg-blue-100 text-blue-800';
      case 'Screening': return 'bg-yellow-100 text-yellow-800';
      case 'Interview': return 'bg-purple-100 text-purple-800';
      case 'Offer': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusChange = (applicationId, newStatus) => {
    console.log(`Changing application ${applicationId} status to ${newStatus}`);
    // In real app, this would update the backend
  };

  const handleScheduleInterview = (applicationId) => {
    console.log(`Scheduling interview for application ${applicationId}`);
    // In real app, this would open a scheduling modal
  };

  return (
    <div className="space-y-6">
      {/* CRITICAL DEBUG Banner */}
      <div className="bg-red-500 text-white p-6 rounded-lg text-center">
        <h1 className="text-2xl font-bold">🚨 JOB APPLICATIONS IS RENDERING! 🚨</h1>
        <p className="text-lg">If you can see this RED banner, the component is working!</p>
      </div>
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Applications</h1>
          <p className="text-gray-600">Manage and review candidate applications</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Total Applications</div>
          <div className="text-2xl font-bold text-gray-900">{applications.length}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">New Applications</div>
          <div className="text-2xl font-bold text-blue-600">
            {applications.filter(app => app.status === 'Applied').length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">In Screening</div>
          <div className="text-2xl font-bold text-yellow-600">
            {applications.filter(app => app.status === 'Screening').length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Interviews</div>
          <div className="text-2xl font-bold text-purple-600">
            {applications.filter(app => app.status === 'Interview').length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-sm text-gray-600">Offers</div>
          <div className="text-2xl font-bold text-green-600">
            {applications.filter(app => app.status === 'Offer').length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Job</label>
            <select
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {jobOptions.map(job => (
                <option key={job} value={job}>{job}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((application) => (
          <div key={application.id} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <Avatar
                  name={application.candidate.name}
                  size="lg"
                  src={application.candidate.avatar}
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {application.candidate.name}
                    </h3>
                    <Badge className={getStatusColor(application.status)}>
                      {application.status}
                    </Badge>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-2">
                    Applied for <span className="font-medium">{application.jobTitle}</span> on {application.appliedDate}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <p><span className="font-medium">Email:</span> {application.candidate.email}</p>
                      <p><span className="font-medium">Phone:</span> {application.candidate.phone}</p>
                      <p><span className="font-medium">Experience:</span> {application.candidate.experience}</p>
                      <p><span className="font-medium">Location:</span> {application.candidate.location}</p>
                    </div>
                    <div>
                      <p><span className="font-medium">Current Company:</span> {application.currentCompany}</p>
                      <p><span className="font-medium">Expected Salary:</span> {application.expectedSalary}</p>
                      <p><span className="font-medium">Notice Period:</span> {application.noticePeriod}</p>
                      <p><span className="font-medium">Education:</span> {application.education}</p>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">Skills:</p>
                    <div className="flex flex-wrap gap-1">
                      {application.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" size="sm">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">Cover Letter:</p>
                    <p className="text-sm text-gray-600 line-clamp-2">{application.coverLetter}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2 ml-4">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(`/resumes/${application.resume}`, '_blank')}
                >
                  View Resume
                </Button>
                
                {application.status === 'Applied' && (
                  <Button
                    size="sm"
                    onClick={() => handleStatusChange(application.id, 'Screening')}
                  >
                    Move to Screening
                  </Button>
                )}
                
                {application.status === 'Screening' && (
                  <Button
                    size="sm"
                    onClick={() => handleScheduleInterview(application.id)}
                  >
                    Schedule Interview
                  </Button>
                )}
                
                {application.status === 'Interview' && (
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => handleStatusChange(application.id, 'Offer')}
                    >
                      Make Offer
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleStatusChange(application.id, 'Rejected')}
                    >
                      Reject
                    </Button>
                  </div>
                )}
                
                {application.status === 'Offer' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusChange(application.id, 'Rejected')}
                  >
                    Withdraw Offer
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No applications found</h3>
          <p className="mt-1 text-sm text-gray-500">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  );
};

export default JobApplications;
