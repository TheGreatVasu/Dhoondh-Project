import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const Profile = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">User Profile</h1>
            <p className="text-gray-600">Manage your personal information and preferences</p>
          </div>
          <div className="flex space-x-3">
            <Link to="/user/profile/edit">
              <Button variant="outline">Edit Profile</Button>
            </Link>
            <Link to="/user/profile/complete">
              <Button>Complete Profile</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Complete Your Profile
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>Complete your profile with detailed information to increase your chances of getting hired. Add your resume, work experience, education, and more.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Profile Overview */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Profile</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your first name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your last name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>
            <div className="mt-6">
              <Button className="w-full">Update Basic Info</Button>
            </div>
          </div>
        </div>

        {/* Profile Completion Status */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile Completion Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Personal Information</span>
                <span className="text-sm text-green-600 font-medium">✓ Complete</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Professional Summary</span>
                <span className="text-sm text-yellow-600 font-medium">⚠ Incomplete</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Education Details</span>
                <span className="text-sm text-red-600 font-medium">✗ Missing</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Work Experience</span>
                <span className="text-sm text-red-600 font-medium">✗ Missing</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Resume Upload</span>
                <span className="text-sm text-red-600 font-medium">✗ Missing</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Job Preferences</span>
                <span className="text-sm text-red-600 font-medium">✗ Missing</span>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div className="bg-gradient-to-r from-primary-lightGreen to-primary-teaGreen h-3 rounded-full" style={{ width: '20%' }}></div>
              </div>
              <p className="text-sm text-gray-600">Profile Completion: 20%</p>
            </div>
            
            <div className="mt-6">
              <Link to="/user/profile/complete">
                <Button className="w-full">Complete Full Profile</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
