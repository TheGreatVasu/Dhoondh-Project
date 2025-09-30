import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { markProfileAsCompleted } from '../utils/profileUtils';
import Button from './ui/Button';
import Input from './ui/Input';
import ProgressBar from './ui/ProgressBar';
import Loader from './ui/Loader';
import brandLogo from '../assets/dhoondh2-logo.png';

const AgentProfileModal = ({ isOpen, onClose, onComplete }) => {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: ''
  });

  const [errors, setErrors] = useState({});
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const totalSteps = 3;

  const updateFormData = (newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
    // Clear errors when user starts typing
    const errorKeys = Object.keys(newData);
    setErrors(prev => {
      const newErrors = { ...prev };
      errorKeys.forEach(key => {
        if (newErrors[key]) {
          delete newErrors[key];
        }
      });
      return newErrors;
    });
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    switch (step) {
      case 0: // Personal Info
        if (!formData.firstName) newErrors.firstName = 'First name is required';
        if (!formData.lastName) newErrors.lastName = 'Last name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        break;
      case 1: // OTP Verification
        if (!otp) newErrors.otp = 'OTP is required';
        if (otp.length !== 6) newErrors.otp = 'OTP must be 6 digits';
        break;
      case 2: // Thank You - no validation needed
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep === 0) {
        // Send OTP when moving from step 0 to step 1
        setOtpSent(true);
        setCurrentStep(1);
      } else {
        setCurrentStep(prev => Math.min(prev + 1, totalSteps - 1));
      }
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Save form data
      localStorage.setItem('agentProfileComplete', 'true');
      localStorage.setItem('agentProfileData', JSON.stringify(formData));
      
      // Mark profile as completed using the utility function
      if (user) {
        markProfileAsCompleted(user);
      }
      
      // Call completion callback
      if (onComplete) onComplete();
      
      // Close modal
      onClose();
    } catch (error) {
      // Handle error silently
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (validateStep(1)) {
      setIsLoading(true);
      try {
        // Simulate OTP verification
        await new Promise(resolve => setTimeout(resolve, 1500));
        setCurrentStep(2);
      } catch (error) {
        // Handle error silently
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSkip = () => {
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Personal Information
        return (
          <div className="space-y-4 sm:space-y-6">
            <div className="text-center mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-2xl font-bold text-primary-black mb-2">Personal Information</h2>
              <p className="text-sm sm:text-base text-gray-600">Let's start with your basic information</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <Input
                label="First Name *"
                name="firstName"
                value={formData.firstName}
                onChange={(e) => updateFormData({ firstName: e.target.value })}
                error={errors.firstName}
                required
              />
              <Input
                label="Last Name *"
                name="lastName"
                value={formData.lastName}
                onChange={(e) => updateFormData({ lastName: e.target.value })}
                error={errors.lastName}
                required
              />
              <Input
                label="Email *"
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData({ email: e.target.value })}
                error={errors.email}
                required
              />
              <Input
                label="Phone Number *"
                name="phone"
                value={formData.phone}
                onChange={(e) => updateFormData({ phone: e.target.value })}
                error={errors.phone}
                required
              />
                <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={(e) => updateFormData({ gender: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-lightGreen focus:border-primary-lightGreen transition-all duration-200"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
                {errors.gender && <p className="text-sm text-red-600 mt-1">{errors.gender}</p>}
              </div>
            </div>
          </div>
        );

      case 1: // OTP Verification
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-lightGreen/20 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-lightGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-primary-black mb-2">Verify Your Email</h2>
              <p className="text-gray-600">
                We've sent a 6-digit verification code to <br />
                <span className="font-semibold text-primary-black">{formData.email}</span>
              </p>
            </div>

            <div className="max-w-sm mx-auto">
              <label className="block text-sm font-medium text-gray-700 mb-2">Enter Verification Code *</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                className="w-full px-4 py-3 text-center text-2xl font-mono border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-lightGreen focus:border-primary-lightGreen transition-all duration-200"
                maxLength={6}
              />
              {errors.otp && <p className="text-sm text-red-600 mt-1 text-center">{errors.otp}</p>}
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-500">
                Didn't receive the code? 
                <button 
                  className="text-primary-lightGreen hover:text-primary-teaGreen font-medium ml-1"
                  onClick={() => {
                    // Resend OTP logic
                    setOtpSent(true);
                  }}
                >
                  Resend
                </button>
              </p>
            </div>
          </div>
        );

      case 2: // Thank You
        return (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-primary-black mb-4">
              Thank You for Registering!
            </h2>
            
            <p className="text-gray-600 text-lg mb-6">
              Welcome to Dhoondh, <span className="font-semibold text-primary-black">{formData.firstName} {formData.lastName}</span>!
            </p>
            
            <div className="bg-primary-lightGreen/10 rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-primary-black mb-3">What's Next?</h3>
              <ul className="text-left space-y-2 text-gray-700">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-lightGreen mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Complete your agency profile
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-lightGreen mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Start connecting with companies
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-lightGreen mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Access exclusive recruitment tools
                </li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getProgressPercentage = () => {
    return ((currentStep + 1) / totalSteps) * 100;
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-2 sm:p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-lightGreen to-primary-teaGreen p-4 sm:p-6 text-primary-black relative">
            {/* Cross Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 hover:bg-white/20 rounded-lg transition-colors z-10"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 pr-12">
              <img src={brandLogo} alt="Dhoondh" className="h-8 sm:h-12 w-auto" />
              <div className="text-center sm:text-left">
                <h1 className="text-xl sm:text-2xl font-bold">Welcome to Dhoondh, Agent!</h1>
                <p className="text-sm sm:text-lg opacity-90">Complete your profile to get the most out of our platform</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 sm:mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs sm:text-sm font-medium">
                  Step {currentStep + 1} of {totalSteps}
                </span>
                <span className="text-xs sm:text-sm font-medium">
                  {Math.round(getProgressPercentage())}% Complete
                </span>
              </div>
              <ProgressBar progress={getProgressPercentage()} color="primary" />
            </div>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto">
            {renderStepContent()}
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
                {currentStep > 0 && currentStep < 2 && (
                  <Button
                    variant="outline"
                    onClick={handlePrev}
                    className="w-full sm:w-auto"
                  >
                    Previous
                  </Button>
                )}
                {currentStep < 2 && (
                  <Button
                    variant="outline"
                    onClick={handleSkip}
                    className="w-full sm:w-auto"
                  >
                    Skip for Now
                  </Button>
                )}
              </div>

              <div className="w-full sm:w-auto">
                {currentStep === 0 && (
                  <Button 
                    onClick={handleNext}
                    className="w-full sm:w-auto"
                  >
                    Send OTP
                  </Button>
                )}
                {currentStep === 1 && (
                  <Button 
                    onClick={handleVerifyOTP}
                    loading={isLoading}
                    disabled={isLoading}
                    className="w-full sm:w-auto"
                  >
                    {isLoading ? <Loader size="sm" /> : 'Verify OTP'}
                  </Button>
                )}
                {currentStep === 2 && (
                  <Button
                    onClick={handleSubmit}
                    loading={isLoading}
                    disabled={isLoading}
                    className="w-full sm:w-auto"
                  >
                    {isLoading ? <Loader size="sm" /> : 'Go to Dashboard'}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentProfileModal;
