import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from './ui/Button';
import Input from './ui/Input';
import Stepper from './ui/Stepper';
import brandLogo from '../assets/dhoondh2-logo.png';

const ProfileCompletionModal = ({ isOpen, onClose, onComplete }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(() => {
    const baseData = {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      dateOfBirth: '',
      gender: '',
      address: ''
    };

    // Add role-specific fields
    if (user?.role === 'agent') {
      return {
        ...baseData,
        agencyName: '',
        experience: '',
        specializations: [],
        services: [],
        feeStructure: '',
        credentials: '',
        portfolio: '',
        references: '',
        availability: ''
      };
    } else if (user?.role === 'company') {
      return {
        ...baseData,
        companyName: '',
        industry: '',
        companySize: '',
        description: '',
        website: '',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        location: ''
      };
    } else {
      return {
        ...baseData,
        headline: '',
        summary: '',
        skills: [],
        education: '',
        resume: null,
        jobTypes: [],
        workModes: []
      };
    }
  });
  const [errors, setErrors] = useState({});

  // Role-specific steps
  const getStepsForRole = (role) => {
    switch (role) {
      case 'agent':
        return [
          { title: 'Personal Info', description: 'Basic information' },
          { title: 'Professional', description: 'Agency details and experience' },
          { title: 'Services', description: 'Services and specializations' }
        ];
      case 'company':
        return [
          { title: 'Company Info', description: 'Basic company information' },
          { title: 'Business Details', description: 'Industry and size' },
          { title: 'Contact Info', description: 'Contact information' }
        ];
      case 'user':
      default:
        return [
          { title: 'Personal Info', description: 'Basic information' },
          { title: 'Professional', description: 'Skills and experience' },
          { title: 'Education', description: 'Educational background' },
          { title: 'Documents', description: 'Resume and portfolio' },
          { title: 'Preferences', description: 'Job preferences' }
        ];
    }
  };

  const steps = getStepsForRole(user?.role);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleArrayInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateCurrentStep = () => {
    const newErrors = {};
    const role = user?.role;
    
    if (role === 'agent') {
      switch (currentStep) {
        case 0: // Personal Info
          if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
          if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
          if (!formData.email.trim()) newErrors.email = 'Email is required';
          else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
          if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
          break;
        case 1: // Professional
          if (!formData.agencyName?.trim()) newErrors.agencyName = 'Agency name is required';
          if (!formData.experience?.trim()) newErrors.experience = 'Experience level is required';
          if (!formData.specializations?.length) newErrors.specializations = 'At least one specialization is required';
          break;
        case 2: // Services
          if (!formData.services?.length) newErrors.services = 'At least one service is required';
          if (!formData.feeStructure?.trim()) newErrors.feeStructure = 'Fee structure is required';
          break;
        default:
          break;
      }
    } else if (role === 'company') {
      switch (currentStep) {
        case 0: // Company Info
          if (!formData.companyName?.trim()) newErrors.companyName = 'Company name is required';
          if (!formData.industry?.trim()) newErrors.industry = 'Industry is required';
          if (!formData.companySize?.trim()) newErrors.companySize = 'Company size is required';
          break;
        case 1: // Business Details
          if (!formData.description?.trim()) newErrors.description = 'Company description is required';
          if (!formData.website?.trim()) newErrors.website = 'Website is required';
          break;
        case 2: // Contact Info
          if (!formData.contactPerson?.trim()) newErrors.contactPerson = 'Contact person is required';
          if (!formData.contactEmail?.trim()) newErrors.contactEmail = 'Contact email is required';
          break;
        default:
          break;
      }
    } else {
      // User validation
      switch (currentStep) {
        case 0: // Personal Info
          if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
          if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
          if (!formData.email.trim()) newErrors.email = 'Email is required';
          else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
          if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
          break;
        case 1: // Professional
          if (!formData.headline.trim()) newErrors.headline = 'Professional headline is required';
          if (!formData.summary.trim()) newErrors.summary = 'Professional summary is required';
          if (formData.skills.length === 0) newErrors.skills = 'At least one skill is required';
          break;
        case 2: // Education
          if (!formData.education.trim()) newErrors.education = 'Education is required';
          break;
        case 3: // Documents
          if (!formData.resume) newErrors.resume = 'Resume upload is required';
          break;
        case 4: // Preferences
          if (formData.jobTypes.length === 0) newErrors.jobTypes = 'At least one job type is required';
          if (formData.workModes.length === 0) newErrors.workModes = 'At least one work mode is required';
          break;
        default:
          break;
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        handleComplete();
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Save form data to localStorage
      localStorage.setItem(`profileData_${user?.role}_${user?.id}`, JSON.stringify(formData));
      
      // Mark profile as completed
      onComplete();
      
      // Show thank you message
      setIsSubmitted(true);
      
      // Redirect to role-specific dashboard after 3 seconds
      setTimeout(() => {
        const role = user?.role;
        if (role === 'agent') {
          navigate('/agent/dashboard');
        } else if (role === 'company') {
          navigate('/company/dashboard');
        } else if (role === 'user') {
          navigate('/jobs');
        } else {
          navigate('/jobs');
        }
      }, 3000);
      
    } catch (error) {
      console.error('Error submitting profile:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  console.log('ProfileCompletionModal render - isOpen:', isOpen, 'isSubmitted:', isSubmitted, 'user:', user);
  
  if (!isOpen) return null;

  // Show thank you message after submission
  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
          <div className="p-8 text-center">
            <div className="mx-auto flex items-center justify-center mb-6">
              <img src={brandLogo} alt="Dhoondh" className="h-16 w-auto" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Thank You, {user?.firstName || 'User'}!
            </h2>
            <p className="text-gray-600 mb-6">
              Your profile has been completed successfully. We'll redirect you to your dashboard in a moment.
            </p>
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-500"></div>
              <span className="ml-2 text-sm text-gray-500">Redirecting...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[95vh] overflow-y-auto shadow-2xl">
        <div className="p-6 md:p-8">
          <div className="text-center mb-6">
            <div className="mx-auto flex items-center justify-center mb-4">
              <img src={brandLogo} alt="Dhoondh" className="h-12 w-auto" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome to Dhoondh, {user?.firstName || 'User'}!
            </h2>
            <p className="text-gray-600">
              Complete your profile to get the most out of our platform
            </p>
          </div>

          <div className="mb-8">
            <Stepper
              steps={steps}
              currentStep={currentStep}
            />
          </div>

          <div className="mb-8">
            {/* Agent Form Steps */}
            {user?.role === 'agent' && (
              <>
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
                      <p className="text-gray-600">Let's start with your basic information</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="First Name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        error={errors.firstName}
                        required
                        placeholder="Enter your first name"
                      />
                      <Input
                        label="Last Name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        error={errors.lastName}
                        required
                        placeholder="Enter your last name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        error={errors.email}
                        required
                        placeholder="Enter your email"
                      />
                      <Input
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        error={errors.phone}
                        required
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Date of Birth"
                        name="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        placeholder="Select your date of birth"
                      />
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleInputChange}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                      </div>
                    </div>

                    <Input
                      label="Address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Enter your address"
                    />
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Professional Details</h3>
                      <p className="text-gray-600">Tell us about your agency and experience</p>
                    </div>

                    <Input
                      label="Agency Name"
                      name="agencyName"
                      value={formData.agencyName}
                      onChange={handleInputChange}
                      error={errors.agencyName}
                      required
                      placeholder="Enter your agency name"
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
                      <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                          errors.experience ? 'border-red-300' : 'border-gray-300'
                        }`}
                        required
                      >
                        <option value="">Select experience level</option>
                        <option value="0-1">0-1 years</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5-10">5-10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                      {errors.experience && <p className="mt-1 text-sm text-red-600">{errors.experience}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Specializations</label>
                      <input
                        type="text"
                        placeholder="Enter specializations separated by commas (e.g., IT Recruitment, Healthcare, Finance)"
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const specialization = e.target.value.trim();
                            if (specialization && !formData.specializations.includes(specialization)) {
                              handleArrayInputChange('specializations', [...formData.specializations, specialization]);
                              e.target.value = '';
                            }
                          }
                        }}
                      />
                      {formData.specializations.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {formData.specializations.map((spec, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {spec}
                              <button
                                type="button"
                                onClick={() => handleArrayInputChange('specializations', formData.specializations.filter((_, i) => i !== index))}
                                className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-500"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      {errors.specializations && <p className="mt-1 text-sm text-red-600">{errors.specializations}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Credentials</label>
                      <textarea
                        name="credentials"
                        rows={3}
                        value={formData.credentials}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="List your certifications, licenses, and professional credentials..."
                      />
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Services & Pricing</h3>
                      <p className="text-gray-600">Define your services and fee structure</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Services Offered</label>
                      <input
                        type="text"
                        placeholder="Enter services separated by commas (e.g., Executive Search, Contract Staffing, Permanent Placement)"
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const service = e.target.value.trim();
                            if (service && !formData.services.includes(service)) {
                              handleArrayInputChange('services', [...formData.services, service]);
                              e.target.value = '';
                            }
                          }
                        }}
                      />
                      {formData.services.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {formData.services.map((service, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                            >
                              {service}
                              <button
                                type="button"
                                onClick={() => handleArrayInputChange('services', formData.services.filter((_, i) => i !== index))}
                                className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-green-400 hover:bg-green-200 hover:text-green-500"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      {errors.services && <p className="mt-1 text-sm text-red-600">{errors.services}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Fee Structure</label>
                      <textarea
                        name="feeStructure"
                        rows={3}
                        value={formData.feeStructure}
                        onChange={handleInputChange}
                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                          errors.feeStructure ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Describe your fee structure (e.g., 15% of annual salary for permanent placements, hourly rates for contract work...)"
                        required
                      />
                      {errors.feeStructure && <p className="mt-1 text-sm text-red-600">{errors.feeStructure}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio/Website</label>
                      <Input
                        name="portfolio"
                        type="url"
                        value={formData.portfolio}
                        onChange={handleInputChange}
                        placeholder="https://your-portfolio.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">References</label>
                      <textarea
                        name="references"
                        rows={3}
                        value={formData.references}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="List key clients or references (optional)..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
                      <select
                        name="availability"
                        value={formData.availability}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Select availability</option>
                        <option value="immediate">Immediate</option>
                        <option value="1-week">1 week</option>
                        <option value="2-weeks">2 weeks</option>
                        <option value="1-month">1 month</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Company Form Steps */}
            {user?.role === 'company' && (
              <>
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Company Information</h3>
                      <p className="text-gray-600">Tell us about your company</p>
                    </div>
                    
                    <Input
                      label="Company Name"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      error={errors.companyName}
                      required
                      placeholder="Enter your company name"
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleInputChange}
                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                          errors.industry ? 'border-red-300' : 'border-gray-300'
                        }`}
                        required
                      >
                        <option value="">Select industry</option>
                        <option value="technology">Technology</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="finance">Finance</option>
                        <option value="education">Education</option>
                        <option value="manufacturing">Manufacturing</option>
                        <option value="retail">Retail</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.industry && <p className="mt-1 text-sm text-red-600">{errors.industry}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Company Size</label>
                      <select
                        name="companySize"
                        value={formData.companySize}
                        onChange={handleInputChange}
                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                          errors.companySize ? 'border-red-300' : 'border-gray-300'
                        }`}
                        required
                      >
                        <option value="">Select company size</option>
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-200">51-200 employees</option>
                        <option value="201-500">201-500 employees</option>
                        <option value="500+">500+ employees</option>
                      </select>
                      {errors.companySize && <p className="mt-1 text-sm text-red-600">{errors.companySize}</p>}
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Business Details</h3>
                      <p className="text-gray-600">More about your business</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Company Description</label>
                      <textarea
                        name="description"
                        rows={4}
                        value={formData.description}
                        onChange={handleInputChange}
                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                          errors.description ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Describe your company, its mission, and what makes it unique..."
                        required
                      />
                      {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                    </div>

                    <Input
                      label="Website"
                      name="website"
                      type="url"
                      value={formData.website}
                      onChange={handleInputChange}
                      error={errors.website}
                      required
                      placeholder="https://yourcompany.com"
                    />
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Contact Information</h3>
                      <p className="text-gray-600">How can candidates reach you?</p>
                    </div>

                    <Input
                      label="Contact Person"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleInputChange}
                      error={errors.contactPerson}
                      required
                      placeholder="Enter contact person name"
                    />

                    <Input
                      label="Contact Email"
                      name="contactEmail"
                      type="email"
                      value={formData.contactEmail}
                      onChange={handleInputChange}
                      error={errors.contactEmail}
                      required
                      placeholder="Enter contact email"
                    />

                    <Input
                      label="Contact Phone"
                      name="contactPhone"
                      type="tel"
                      value={formData.contactPhone}
                      onChange={handleInputChange}
                      placeholder="Enter contact phone"
                    />

                    <Input
                      label="Location"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Enter company location"
                    />
                  </div>
                )}
              </>
            )}

            {/* User Form Steps (simplified) */}
            {user?.role === 'user' && (
              <>
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
                      <p className="text-gray-600">Let's start with your basic information</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="First Name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        error={errors.firstName}
                        required
                        placeholder="Enter your first name"
                      />
                      <Input
                        label="Last Name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        error={errors.lastName}
                        required
                        placeholder="Enter your last name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        error={errors.email}
                        required
                        placeholder="Enter your email"
                      />
                      <Input
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        error={errors.phone}
                        required
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Professional Details</h3>
                      <p className="text-gray-600">Tell us about your professional background</p>
                    </div>

                    <Input
                      label="Professional Headline"
                      name="headline"
                      value={formData.headline}
                      onChange={handleInputChange}
                      error={errors.headline}
                      required
                      placeholder="e.g., Senior React Developer"
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Professional Summary</label>
                      <textarea
                        name="summary"
                        rows={4}
                        value={formData.summary}
                        onChange={handleInputChange}
                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                          errors.summary ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Write a brief summary of your professional background..."
                        required
                      />
                      {errors.summary && <p className="mt-1 text-sm text-red-600">{errors.summary}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
                      <input
                        type="text"
                        placeholder="Enter skills separated by commas (e.g., React, JavaScript, Node.js)"
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const skill = e.target.value.trim();
                            if (skill && !formData.skills.includes(skill)) {
                              handleArrayInputChange('skills', [...formData.skills, skill]);
                              e.target.value = '';
                            }
                          }
                        }}
                      />
                      {formData.skills.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {formData.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {skill}
                              <button
                                type="button"
                                onClick={() => handleArrayInputChange('skills', formData.skills.filter((_, i) => i !== index))}
                                className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-500"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      {errors.skills && <p className="mt-1 text-sm text-red-600">{errors.skills}</p>}
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Education</h3>
                      <p className="text-gray-600">Tell us about your educational background</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
                      <textarea
                        name="education"
                        rows={3}
                        value={formData.education}
                        onChange={handleInputChange}
                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                          errors.education ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Enter your educational background..."
                        required
                      />
                      {errors.education && <p className="mt-1 text-sm text-red-600">{errors.education}</p>}
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Documents</h3>
                      <p className="text-gray-600">Upload your resume and portfolio</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Resume</label>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setFormData(prev => ({ ...prev, resume: e.target.files[0] }))}
                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
                          errors.resume ? 'border-red-300' : 'border-gray-300'
                        }`}
                        required
                      />
                      {errors.resume && <p className="mt-1 text-sm text-red-600">{errors.resume}</p>}
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold mb-2">Job Preferences</h3>
                      <p className="text-gray-600">What kind of opportunities are you looking for?</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Job Types</label>
                      <div className="space-y-2">
                        {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'].map(type => (
                          <label key={type} className="flex items-center">
                            <input
                              type="checkbox"
                              name="jobTypes"
                              value={type}
                              checked={formData.jobTypes.includes(type)}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (e.target.checked) {
                                  handleArrayInputChange('jobTypes', [...formData.jobTypes, value]);
                                } else {
                                  handleArrayInputChange('jobTypes', formData.jobTypes.filter(t => t !== value));
                                }
                              }}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="ml-2 text-sm text-gray-700">{type}</span>
                          </label>
                        ))}
                      </div>
                      {errors.jobTypes && <p className="mt-1 text-sm text-red-600">{errors.jobTypes}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Work Modes</label>
                      <div className="space-y-2">
                        {['Remote', 'On-site', 'Hybrid'].map(mode => (
                          <label key={mode} className="flex items-center">
                            <input
                              type="checkbox"
                              name="workModes"
                              value={mode}
                              checked={formData.workModes.includes(mode)}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (e.target.checked) {
                                  handleArrayInputChange('workModes', [...formData.workModes, value]);
                                } else {
                                  handleArrayInputChange('workModes', formData.workModes.filter(m => m !== value));
                                }
                              }}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="ml-2 text-sm text-gray-700">{mode}</span>
                          </label>
                        ))}
                      </div>
                      {errors.workModes && <p className="mt-1 text-sm text-red-600">{errors.workModes}</p>}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 pt-6 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={handleSkip}
              className="w-full sm:w-auto"
            >
              Skip for now
            </Button>
            <div className="flex flex-col sm:flex-row gap-3">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  className="w-full sm:w-auto"
                >
                  Previous
                </Button>
              )}
              <Button 
                onClick={handleNext}
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : (currentStep === steps.length - 1 ? 'Complete Profile' : 'Next')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCompletionModal;