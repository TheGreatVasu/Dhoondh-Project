import React, { useState } from 'react';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Tabs from '../../components/ui/Tabs';

const UserStatus = () => {
  const [activeTab, setActiveTab] = useState('all');

  // Mock application data
  const applications = [
    {
      id: 1,
      jobTitle: 'Senior React Developer',
      company: 'TechCorp',
      appliedDate: '2024-01-15',
      status: 'under-review',
      location: 'San Francisco, CA',
      salary: { min: 120000, max: 150000 },
      type: 'Full-time',
      matchScore: 95,
      lastUpdate: '2024-01-16',
      notes: 'Application received and under review'
    },
    {
      id: 2,
      jobTitle: 'Frontend Engineer',
      company: 'StartupXYZ',
      appliedDate: '2024-01-10',
      status: 'interview-scheduled',
      location: 'New York, NY',
      salary: { min: 100000, max: 130000 },
      type: 'Full-time',
      matchScore: 87,
      lastUpdate: '2024-01-14',
      notes: 'Interview scheduled for January 20th at 2:00 PM'
    },
    {
      id: 3,
      jobTitle: 'Full Stack Developer',
      company: 'InnovateLab',
      appliedDate: '2024-01-05',
      status: 'rejected',
      location: 'Austin, TX',
      salary: { min: 80, max: 120 },
      type: 'Contract',
      matchScore: 92,
      lastUpdate: '2024-01-12',
      notes: 'Thank you for your interest. We have decided to move forward with another candidate.'
    },
    {
      id: 4,
      jobTitle: 'UI/UX Designer',
      company: 'DesignStudio',
      appliedDate: '2024-01-08',
      status: 'offer-received',
      location: 'Los Angeles, CA',
      salary: { min: 60, max: 80 },
      type: 'Part-time',
      matchScore: 78,
      lastUpdate: '2024-01-16',
      notes: 'Congratulations! We would like to extend an offer to you.'
    },
    {
      id: 5,
      jobTitle: 'DevOps Engineer',
      company: 'CloudTech',
      appliedDate: '2024-01-12',
      status: 'under-review',
      location: 'Seattle, WA',
      salary: { min: 110000, max: 140000 },
      type: 'Full-time',
      matchScore: 85,
      lastUpdate: '2024-01-15',
      notes: 'Application is being reviewed by the hiring team'
    }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      'under-review': { variant: 'warning', label: 'Under Review' },
      'interview-scheduled': { variant: 'info', label: 'Interview Scheduled' },
      'offer-received': { variant: 'success', label: 'Offer Received' },
      'rejected': { variant: 'danger', label: 'Not Selected' },
      'accepted': { variant: 'success', label: 'Accepted' }
    };
    
    const config = statusConfig[status] || { variant: 'secondary', label: 'Unknown' };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getStatusColor = (status) => {
    const colors = {
      'under-review': 'border-yellow-200 bg-yellow-50',
      'interview-scheduled': 'border-blue-200 bg-blue-50',
      'offer-received': 'border-green-200 bg-green-50',
      'rejected': 'border-red-200 bg-red-50',
      'accepted': 'border-green-200 bg-green-50'
    };
    return colors[status] || 'border-gray-200 bg-gray-50';
  };

  const filteredApplications = applications.filter(app => {
    if (activeTab === 'all') return true;
    return app.status === activeTab;
  });

  const tabs = [
    { id: 'all', label: 'All Applications', count: applications.length },
    { id: 'under-review', label: 'Under Review', count: applications.filter(app => app.status === 'under-review').length },
    { id: 'interview-scheduled', label: 'Interviews', count: applications.filter(app => app.status === 'interview-scheduled').length },
    { id: 'offer-received', label: 'Offers', count: applications.filter(app => app.status === 'offer-received').length },
    { id: 'rejected', label: 'Not Selected', count: applications.filter(app => app.status === 'rejected').length }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary-black">Application Status</h1>
          <p className="text-gray-600 mt-2">
            Track the progress of your job applications
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button variant="outline">
            Export Applications
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="text-2xl font-bold text-primary-black">{applications.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary-lightGreen rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Under Review</p>
              <p className="text-2xl font-bold text-yellow-600">
                {applications.filter(app => app.status === 'under-review').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Interviews</p>
              <p className="text-2xl font-bold text-blue-600">
                {applications.filter(app => app.status === 'interview-scheduled').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Offers</p>
              <p className="text-2xl font-bold text-green-600">
                {applications.filter(app => app.status === 'offer-received').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl p-6 shadow-soft">
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>

      {/* Applications List */}
      <div className="space-y-6">
        {filteredApplications.length > 0 ? (
          filteredApplications.map(application => (
            <div
              key={application.id}
              className={`bg-white rounded-2xl p-6 shadow-soft border-l-4 ${getStatusColor(application.status)}`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary-black mb-2">
                        {application.jobTitle}
                      </h3>
                      <p className="text-lg text-gray-600 mb-2">
                        {application.company} • {application.location}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{application.type}</span>
                        <span>•</span>
                        <span>
                          ${application.salary.min.toLocaleString()}
                          {application.salary.max && ` - $${application.salary.max.toLocaleString()}`}
                          {application.salary.max && application.salary.max < 1000 ? '/hr' : ''}
                        </span>
                        <span>•</span>
                        <span>Match: {application.matchScore}%</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      {getStatusBadge(application.status)}
                      <span className="text-xs text-gray-500">
                        Applied {new Date(application.appliedDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Latest Update:</strong> {application.notes}
                    </p>
                    <p className="text-xs text-gray-500">
                      Last updated: {new Date(application.lastUpdate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  {application.status === 'offer-received' && (
                    <Button size="sm">
                      Respond to Offer
                    </Button>
                  )}
                  {application.status === 'interview-scheduled' && (
                    <Button variant="outline" size="sm">
                      View Interview Details
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
            <p className="text-gray-500 mb-4">
              {activeTab === 'all' 
                ? "You haven't applied to any jobs yet." 
                : `No applications with status "${activeTab}" found.`
              }
            </p>
            <Button>
              Browse Jobs
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserStatus;
