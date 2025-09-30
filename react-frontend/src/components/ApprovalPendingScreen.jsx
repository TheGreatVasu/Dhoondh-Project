import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from './ui/Button';
import Header from './layout/Header';

const ApprovalPendingScreen = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleBackToMainSite = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-teaGreen/5 via-white to-primary-lightGreen/10">
      {/* Header */}
      <Header />
      
      {/* Main Content - Full Page Layout */}
      <main className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <header className="text-center mb-12 sm:mb-16">
            {/* Clock Icon with Animation */}
            <div className="relative mb-6 sm:mb-8 mt-8 sm:mt-12">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                <svg 
                  className="w-8 h-8 sm:w-10 sm:h-10 text-white animate-pulse" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
              </div>
              {/* Animated rings */}
              <div className="absolute inset-0 w-16 h-16 sm:w-20 sm:h-20 mx-auto border-2 border-yellow-300 rounded-full animate-ping opacity-20" aria-hidden="true"></div>
              <div className="absolute inset-0 w-20 h-20 sm:w-24 sm:h-24 mx-auto border border-yellow-200 rounded-full animate-pulse opacity-30" aria-hidden="true"></div>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-black mb-4 sm:mb-6 leading-tight">
              Approval Pending
            </h1>
            
            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
              Agents are reviewing your documents. Meanwhile, you can start job posting.
            </p>
          </header>

          {/* Content Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
            {/* What happens next section */}
            <article className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8 sm:p-10">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-4 sm:ml-6">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-800 mb-6 sm:mb-8">
                    What happens next?
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6" role="list">
                    <li className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mt-1" aria-hidden="true">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-base sm:text-lg text-blue-700">Our team will review your registration details</p>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mt-1" aria-hidden="true">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-base sm:text-lg text-blue-700">We'll verify your company information</p>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mt-1" aria-hidden="true">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-base sm:text-lg text-blue-700">You'll receive an email notification once approved</p>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mt-1" aria-hidden="true">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-base sm:text-lg text-blue-700">Approval typically takes 24-48 hours</p>
                    </li>
                  </ul>
                </div>
              </div>
            </article>

            {/* Contact Information */}
            <article className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-2xl p-8 sm:p-10">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-gray-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                  </svg>
                </div>
                <div className="ml-4 sm:ml-6">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">Need help? Contact our support team</h3>
                  <address className="space-y-3 sm:space-y-4 not-italic">
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <p className="text-base sm:text-lg text-gray-600">
                        <span className="font-medium">Email:</span> 
                        <a href="mailto:operations@dhoondh.in" className="text-blue-600 hover:text-blue-800 transition-colors duration-200 ml-1">
                          operations@dhoondh.in
                        </a>
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <p className="text-base sm:text-lg text-gray-600">
                        <span className="font-medium">Phone:</span> 
                        <a href="tel:+918140243880" className="text-blue-600 hover:text-blue-800 transition-colors duration-200 ml-1">
                          +91 81402 43880
                        </a>
                      </p>
                    </div>
                  </address>
                </div>
              </div>
            </article>
          </section>

          {/* Job Posting Section */}
          <section className="bg-gradient-to-r from-primary-lightGreen/10 to-primary-teaGreen/10 border border-primary-lightGreen/20 rounded-2xl p-8 sm:p-10 mb-12 sm:mb-16">
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary-lightGreen/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-primary-lightGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary-black mb-4">
                Start Posting Jobs
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                While our agents review your documents, you can start creating job postings. 
                Your jobs will be visible on the Jobs Listing Page after agent review.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => navigate('/company/dashboard')} 
                  className="px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                  size="lg"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z" />
                  </svg>
                  Go to Dashboard
                </Button>
                <Button 
                  onClick={() => navigate('/company/jobs/create')} 
                  variant="outline"
                  className="px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-semibold border-2 border-primary-lightGreen text-primary-lightGreen hover:bg-primary-lightGreen hover:text-white transition-all duration-300"
                  size="lg"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Create Job Posting
                </Button>
              </div>
            </div>
          </section>

          {/* Action Buttons Section */}
          <section className="text-center mb-12 sm:mb-16" aria-labelledby="actions-heading">
            <h2 id="actions-heading" className="sr-only">Available Actions</h2>
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center mb-8">
              <Button 
                onClick={() => window.location.reload()} 
                className="px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                variant="outline"
                size="lg"
                aria-label="Refresh the approval status"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh Status
              </Button>
              <Button 
                onClick={handleBackToMainSite} 
                className="px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 focus:ring-2 focus:ring-primary-teaGreen focus:ring-offset-2"
                size="lg"
                aria-label="Go back to the main website"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Back to Main Site
              </Button>
            </div>

            {/* Secondary Actions */}
            <div className="flex justify-center">
              <Button 
                onClick={handleLogout} 
                className="px-6 py-3 text-sm sm:text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-all duration-200 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                variant="ghost"
                aria-label="Logout from your account"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </Button>
            </div>
          </section>

          {/* Footer Message */}
          <footer className="text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-200">
              <p className="text-base sm:text-lg text-gray-600">
                Thank you for your patience. We're working hard to get you started! 🚀
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default ApprovalPendingScreen;
