import React, { useState, useEffect } from 'react';

const LoginCredentials = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  
  const credentials = [
    { email: 'User@example.com', password: 'Password', role: 'User' },
    { email: 'Agent@example.com', password: 'Password', role: 'Agent' },
    { email: 'Company@example.com', password: 'Password', role: 'Company' }
  ];

  // Check if user has previously dismissed the component
  useEffect(() => {
    const dismissed = localStorage.getItem('loginCredentialsDismissed');
    if (dismissed === 'true') {
      setIsVisible(false);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    // Remember that user dismissed it
    localStorage.setItem('loginCredentialsDismissed', 'true');
  };

  const handleToggle = () => {
    setIsMinimized(!isMinimized);
  };

  const handleShowAgain = () => {
    setIsVisible(true);
    setIsMinimized(false);
    // Remove the dismissed flag
    localStorage.removeItem('loginCredentialsDismissed');
  };

  // If completely hidden, show a small button to bring it back
  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={handleShowAgain}
          className="bg-primary-teaGreen hover:bg-primary-lightGreen text-primary-black px-4 py-2 rounded-lg shadow-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium"
          title="Show Testing Credentials"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
          Testing Credentials
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4 max-w-sm z-50">
      {/* Header with close and minimize buttons */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-900">🔑 Login Credentials</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={handleToggle}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 rounded-full hover:bg-gray-100"
            aria-label={isMinimized ? "Expand credentials" : "Minimize credentials"}
            title={isMinimized ? "Expand" : "Minimize"}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMinimized ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              )}
            </svg>
          </button>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 rounded-full hover:bg-gray-100"
            aria-label="Close login credentials"
            title="Close"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Content - only show if not minimized */}
      {!isMinimized && (
        <>
          <div className="space-y-2">
            {credentials.map((cred, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-3">
                <div className="text-sm font-medium text-gray-900">{cred.role}</div>
                <div className="text-xs text-gray-600 mt-1">
                  <div><span className="font-medium">Email:</span> {cred.email}</div>
                  <div><span className="font-medium">Password:</span> {cred.password}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-xs text-gray-500">
            💡 Use these credentials to test different user roles
          </div>
        </>
      )}
    </div>
  );
};

export default LoginCredentials;
