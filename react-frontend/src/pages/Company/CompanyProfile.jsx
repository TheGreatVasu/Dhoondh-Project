import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const CompanyProfile = () => {
  const [profileData, setProfileData] = useState({
    companyName: 'TechCorp Solutions Pvt Ltd',
    companyId: 'TC001234',
    gstNumber: '22AAAAA0000A1Z5',
    panNumber: 'AAAAA0000A',
    registrationNumber: 'U12345AB1234PQR1',
    businessType: 'private-limited',
    industry: 'technology',
    companySize: '51-200',
    foundedYear: '2018',
    website: 'https://www.techcorp.com',
    description: 'We are a leading technology company specializing in innovative software solutions for businesses worldwide.',
    address: '123 Tech Park, Sector 5',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    country: 'India',
    contactPerson: 'John Smith',
    contactEmail: 'contact@techcorp.com',
    contactPhone: '+91 98765 43210',
    hrEmail: 'hr@techcorp.com',
    hrPhone: '+91 98765 43211',
    linkedinUrl: 'https://linkedin.com/company/techcorp',
    twitterUrl: 'https://twitter.com/techcorp',
    facebookUrl: 'https://facebook.com/techcorp',
    logo: null,
    isVerified: false,
    verificationStatus: 'pending'
  });

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccessMessage(true);
    console.log('Profile updated:', profileData);
    // In real app, this would save to backend
  };

  const tabs = [
    { id: 'basic', name: 'Basic Information', icon: '🏢' },
    { id: 'legal', name: 'Legal Details', icon: '📋' },
    { id: 'contact', name: 'Contact Information', icon: '📞' },
    { id: 'social', name: 'Social Media', icon: '🌐' },
    { id: 'documents', name: 'Documents', icon: '📄' }
  ];

  const renderBasicInfo = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Company Name"
          name="companyName"
          value={profileData.companyName}
          onChange={handleInputChange}
          required
        />
        <Input
          label="Company ID"
          name="companyId"
          value={profileData.companyId}
          onChange={handleInputChange}
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
          <select
            name="industry"
            value={profileData.industry}
            onChange={handleInputChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          >
            <option value="technology">Technology</option>
            <option value="finance">Finance & Banking</option>
            <option value="healthcare">Healthcare</option>
            <option value="education">Education</option>
            <option value="manufacturing">Manufacturing</option>
            <option value="retail">Retail & E-commerce</option>
            <option value="consulting">Consulting</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company Size</label>
          <select
            name="companySize"
            value={profileData.companySize}
            onChange={handleInputChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          >
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="500+">500+ employees</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Founded Year"
          name="foundedYear"
          type="number"
          value={profileData.foundedYear}
          onChange={handleInputChange}
          required
        />
        <Input
          label="Website"
          name="website"
          type="url"
          value={profileData.website}
          onChange={handleInputChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Company Description</label>
        <textarea
          name="description"
          rows={4}
          value={profileData.description}
          onChange={handleInputChange}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Tell us about your company..."
          required
        />
      </div>
    </div>
  );

  const renderLegalDetails = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="GST Number"
          name="gstNumber"
          value={profileData.gstNumber}
          onChange={handleInputChange}
          required
        />
        <Input
          label="PAN Number"
          name="panNumber"
          value={profileData.panNumber}
          onChange={handleInputChange}
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Registration Number"
          name="registrationNumber"
          value={profileData.registrationNumber}
          onChange={handleInputChange}
          required
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
          <select
            name="businessType"
            value={profileData.businessType}
            onChange={handleInputChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          >
            <option value="private-limited">Private Limited</option>
            <option value="public-limited">Public Limited</option>
            <option value="llp">Limited Liability Partnership</option>
            <option value="partnership">Partnership</option>
            <option value="sole-proprietorship">Sole Proprietorship</option>
            <option value="ngo">NGO/Trust</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderContactInfo = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Contact Person"
          name="contactPerson"
          value={profileData.contactPerson}
          onChange={handleInputChange}
          required
        />
        <Input
          label="Contact Email"
          name="contactEmail"
          type="email"
          value={profileData.contactEmail}
          onChange={handleInputChange}
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Contact Phone"
          name="contactPhone"
          value={profileData.contactPhone}
          onChange={handleInputChange}
          required
        />
        <Input
          label="HR Email"
          name="hrEmail"
          type="email"
          value={profileData.hrEmail}
          onChange={handleInputChange}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="HR Phone"
          name="hrPhone"
          value={profileData.hrPhone}
          onChange={handleInputChange}
        />
        <Input
          label="Address"
          name="address"
          value={profileData.address}
          onChange={handleInputChange}
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Input
          label="City"
          name="city"
          value={profileData.city}
          onChange={handleInputChange}
          required
        />
        <Input
          label="State"
          name="state"
          value={profileData.state}
          onChange={handleInputChange}
          required
        />
        <Input
          label="PIN Code"
          name="pincode"
          value={profileData.pincode}
          onChange={handleInputChange}
          required
        />
      </div>
    </div>
  );

  const renderSocialMedia = () => (
    <div className="space-y-6">
      <Input
        label="LinkedIn URL"
        name="linkedinUrl"
        type="url"
        value={profileData.linkedinUrl}
        onChange={handleInputChange}
        placeholder="https://linkedin.com/company/yourcompany"
      />
      
      <Input
        label="Twitter URL"
        name="twitterUrl"
        type="url"
        value={profileData.twitterUrl}
        onChange={handleInputChange}
        placeholder="https://twitter.com/yourcompany"
      />
      
      <Input
        label="Facebook URL"
        name="facebookUrl"
        type="url"
        value={profileData.facebookUrl}
        onChange={handleInputChange}
        placeholder="https://facebook.com/yourcompany"
      />
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="mt-4">
          <label htmlFor="company-logo" className="cursor-pointer">
            <span className="mt-2 block text-sm font-medium text-gray-900">
              Company Logo
            </span>
            <span className="mt-1 block text-sm text-gray-500">
              PNG, JPG, SVG up to 5MB
            </span>
          </label>
          <input
            id="company-logo"
            name="logo"
            type="file"
            className="sr-only"
            accept=".png,.jpg,.jpeg,.svg"
            onChange={handleInputChange}
          />
        </div>
      </div>
      
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Verification Status</h4>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${
            profileData.verificationStatus === 'verified' ? 'bg-green-400' :
            profileData.verificationStatus === 'pending' ? 'bg-yellow-400' : 'bg-red-400'
          }`}></div>
          <span className="text-sm text-gray-600 capitalize">
            {profileData.verificationStatus} - {profileData.verificationStatus === 'pending' ? 'Under Review' : 'Complete'}
          </span>
        </div>
        {profileData.verificationStatus === 'pending' && (
          <p className="text-xs text-gray-500 mt-1">
            Your documents are being reviewed. You will receive approval within 24-48 hours.
          </p>
        )}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic': return renderBasicInfo();
      case 'legal': return renderLegalDetails();
      case 'contact': return renderContactInfo();
      case 'social': return renderSocialMedia();
      case 'documents': return renderDocuments();
      default: return renderBasicInfo();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Company Profile</h1>
        <p className="text-gray-600">Manage your company information and settings</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          {renderTabContent()}
        </div>

        {showSuccessMessage && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">
                  Profile Updated Successfully!
                </h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>Your company profile has been updated. Changes will be reviewed and approved within 24-48 hours.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <Button type="submit" className="px-8">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CompanyProfile;
