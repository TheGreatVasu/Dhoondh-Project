import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormSteps } from '../../hooks/useFormSteps';
import { setCompanyRegistrationSubmitted } from '../../utils/authUtils';
import Stepper from '../../components/ui/Stepper';
import Button from '../../components/ui/Button';
import brandLogo from '../../assets/dhoondh2-logo.png';
import {
  CompanyBasicInfo,
  ContactInformation,
  BusinessDetails,
  LegalDocuments,
  ReviewAndSubmit,
} from '../../components/company/CompanyRegistrationSteps';

const RegisterCompany = () => {
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stepErrors, setStepErrors] = useState({});
  
  const steps = [
    { title: 'Company Info', description: 'Basic company information' },
    { title: 'Contact Details', description: 'Contact information' },
    { title: 'Business Details', description: 'Industry and size' },
    { title: 'Legal Documents', description: 'GST, PAN, and documents' },
    { title: 'Review & Submit', description: 'Final review' },
  ];

  const {
    currentStep,
    formData,
    nextStep,
    prevStep,
    goToStep,
    updateFormData,
  } = useFormSteps(steps);

  const handleNext = (errors = {}) => {
    if (Object.keys(errors).length === 0) {
      setStepErrors({});
      if (currentStep < steps.length - 1) {
        nextStep();
      }
    } else {
      setStepErrors(errors);
    }
  };

  const handlePrev = () => {
    setStepErrors({});
    if (currentStep > 0) {
      prevStep();
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Set registration as submitted but not yet approved
      setCompanyRegistrationSubmitted();
      
      setIsSubmitted(true);
    } catch (error) {
      // Handle error silently
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStepClick = (stepIndex) => {
    if (stepIndex <= currentStep) {
      goToStep(stepIndex);
      setStepErrors({});
    }
  };

  const renderStepContent = () => {
    const commonProps = {
      formData,
      updateFormData,
      errors: stepErrors,
    };

    switch (currentStep) {
      case 0:
        return <CompanyBasicInfo {...commonProps} onNext={handleNext} />;
      case 1:
        return <ContactInformation {...commonProps} onNext={handleNext} onPrev={handlePrev} />;
      case 2:
        return <BusinessDetails {...commonProps} onNext={handleNext} onPrev={handlePrev} />;
      case 3:
        return <LegalDocuments {...commonProps} onNext={handleNext} onPrev={handlePrev} />;
      case 4:
        return (
          <ReviewAndSubmit
            {...commonProps}
            onPrev={handlePrev}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        );
      default:
        return null;
    }
  };

  // Show approval message after submission
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-teaGreen/5 via-white to-primary-lightGreen/10 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-primary-teaGreen/20 to-primary-lightGreen/20 px-6 sm:px-8 lg:px-12 py-8 sm:py-12">
              <div className="text-center">
                {/* Success Icon */}
                <div className="relative mb-6 sm:mb-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {/* Animated rings */}
                  <div className="absolute inset-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto border-2 border-green-300 rounded-full animate-ping opacity-20"></div>
                  <div className="absolute inset-0 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 mx-auto border border-green-200 rounded-full animate-pulse opacity-30"></div>
                </div>
                
                {/* Main Heading */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-black mb-4 sm:mb-6 leading-tight">
                  Registration Submitted Successfully!
                </h1>
                
                {/* Subtitle */}
                <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed">
                  Your company registration has been submitted for verification. Our team will review your information and get back to you soon.
                </p>
              </div>
            </div>

            {/* Content Section */}
            <div className="px-6 sm:px-8 lg:px-12 py-8 sm:py-12">
              {/* What happens next section */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 sm:p-8 mb-8 sm:mb-10">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">What happens next?</h2>
                
                {/* Steps Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {/* Step 1 */}
                  <div className="text-center group">
                    <div className="relative mb-4 sm:mb-6">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center mx-auto text-xl sm:text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                        1
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-blue-600 mb-2 sm:mb-3">Agent Review</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      Our team reviews your registration details and documents
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="text-center group">
                    <div className="relative mb-4 sm:mb-6">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center mx-auto text-xl sm:text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                        2
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-blue-600 mb-2 sm:mb-3">Verification</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      We verify your company information and contact details
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="text-center group sm:col-span-2 lg:col-span-1">
                    <div className="relative mb-4 sm:mb-6">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center mx-auto text-xl sm:text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                        3
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-blue-600 mb-2 sm:mb-3">Approval</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      You'll receive approval within 24-48 hours via email
                    </p>
                  </div>
                </div>
              </div>

              {/* Important Notice */}
              <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-400 rounded-xl p-4 sm:p-6 mb-8 sm:mb-10">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3 sm:ml-4">
                    <h3 className="text-sm sm:text-base font-bold text-yellow-800 mb-1 sm:mb-2">Important Notice</h3>
                    <p className="text-sm sm:text-base text-yellow-700 leading-relaxed">
                      You will receive an email notification once your company is approved. After approval, you'll have full access to the company dashboard and can start posting jobs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
                <Button 
                  onClick={() => navigate('/company/dashboard')}
                  className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  size="lg"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Check Approval Status
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => navigate('/')}
                  className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold border-2 hover:bg-gray-50 transition-all duration-300"
                  size="lg"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  Back to Home
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-teaGreen/5 via-white to-primary-lightGreen/10">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src={brandLogo} alt="Dhoondh" className="h-8 w-auto" />
              <div>
                <h1 className="text-xl font-bold text-primary-black">Company Registration</h1>
                <p className="text-sm text-gray-600">Join thousands of companies on Dhoondh</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-500">
                Step {currentStep + 1} of {steps.length}
              </div>
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="text-sm px-3 py-2 border"
              >
                Back to Main
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Progress Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-primary-black mb-6">Registration Progress</h2>
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      index === currentStep
                        ? 'bg-primary-lightGreen/20 border border-primary-lightGreen'
                        : index < currentStep
                        ? 'bg-green-50 border border-green-200'
                        : 'bg-gray-50 border border-gray-200'
                    }`}
                    onClick={() => handleStepClick(index)}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        index === currentStep
                          ? 'bg-primary-lightGreen text-white'
                          : index < currentStep
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-300 text-gray-600'
                      }`}
                    >
                      {index < currentStep ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-sm font-medium ${
                        index === currentStep ? 'text-primary-black' : 'text-gray-700'
                      }`}>
                        {step.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary-lightGreen to-primary-teaGreen h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12">
              {renderStepContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterCompany;