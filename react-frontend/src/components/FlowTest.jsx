import React, { useState } from 'react';
import Button from './ui/Button';

const FlowTest = () => {
  const [testResults, setTestResults] = useState([]);

  const runTests = () => {
    const results = [];
    
    // Test 1: Check if profile completion status is stored correctly
    const isProfileComplete = localStorage.getItem('userProfileComplete') === 'true';
    results.push({
      test: 'Profile Completion Status',
      status: isProfileComplete ? 'PASS' : 'FAIL',
      message: isProfileComplete ? 'Profile marked as complete' : 'Profile not marked as complete'
    });

    // Test 2: Check if profile data is stored
    const profileData = localStorage.getItem('userProfileData');
    results.push({
      test: 'Profile Data Storage',
      status: profileData ? 'PASS' : 'FAIL',
      message: profileData ? 'Profile data stored successfully' : 'No profile data found'
    });

    // Test 3: Check redirect logic
    const userRole = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).role : null;
    const expectedRedirect = isProfileComplete ? '/user/dashboard' : '/user/dashboard/form';
    results.push({
      test: 'Redirect Logic',
      status: 'INFO',
      message: `User role: ${userRole}, Expected redirect: ${expectedRedirect}`
    });

    // Test 4: Check form validation
    const hasRequiredFields = profileData ? JSON.parse(profileData) : {};
    const requiredFields = ['firstName', 'lastName', 'phone', 'city', 'professionalHeadline', 'keySkills', 'experience'];
    const missingFields = requiredFields.filter(field => !hasRequiredFields[field]);
    results.push({
      test: 'Form Validation',
      status: missingFields.length === 0 ? 'PASS' : 'FAIL',
      message: missingFields.length === 0 ? 'All required fields present' : `Missing fields: ${missingFields.join(', ')}`
    });

    setTestResults(results);
  };

  const clearTestData = () => {
    localStorage.removeItem('userProfileComplete');
    localStorage.removeItem('userProfileData');
    setTestResults([]);
  };

  const simulateNewUser = () => {
    localStorage.removeItem('userProfileComplete');
    localStorage.removeItem('userProfileData');
    setTestResults([]);
  };

  const simulateCompleteUser = () => {
    const mockProfileData = {
      firstName: 'John',
      lastName: 'Doe',
      phone: '1234567890',
      city: 'Mumbai',
      professionalHeadline: 'Senior React Developer',
      keySkills: 'React, Node.js, JavaScript',
      experience: '5-10',
      preferredJobTypes: ['Full-time'],
      preferredWorkModes: ['Remote']
    };
    localStorage.setItem('userProfileComplete', 'true');
    localStorage.setItem('userProfileData', JSON.stringify(mockProfileData));
    setTestResults([]);
  };

  return (
    <div className="fixed bottom-4 left-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4 max-w-md z-50">
      <h3 className="font-bold text-gray-900 mb-3">Flow Test Panel</h3>
      
      <div className="space-y-2 mb-4">
        <Button size="sm" onClick={runTests} className="w-full">
          Run Tests
        </Button>
        <Button size="sm" variant="outline" onClick={simulateNewUser} className="w-full">
          Simulate New User
        </Button>
        <Button size="sm" variant="outline" onClick={simulateCompleteUser} className="w-full">
          Simulate Complete User
        </Button>
        <Button size="sm" variant="outline" onClick={clearTestData} className="w-full">
          Clear Test Data
        </Button>
      </div>

      {testResults.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-semibold text-gray-900">Test Results:</h4>
          {testResults.map((result, index) => (
            <div key={index} className={`p-2 rounded text-sm ${
              result.status === 'PASS' ? 'bg-green-100 text-green-800' :
              result.status === 'FAIL' ? 'bg-red-100 text-red-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              <div className="font-medium">{result.test}</div>
              <div className="text-xs">{result.message}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FlowTest;
