import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import BackendStatus from '../../components/ui/BackendStatus';
import brandLogo from '../../assets/dhoondh2-logo.png';

const OTPVerify = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { verifyOTP } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get email from location state or localStorage
  const email = location.state?.email || localStorage.getItem('pendingEmail') || 'demo@example.com';

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!otp.trim()) {
      setError('Please enter the OTP');
      return;
    }
    
    if (otp.length !== 6) {
      setError('OTP must be 6 digits');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      console.log('Verifying OTP:', { email, otp });
      await verifyOTP({ email, otp });
      console.log('OTP verified successfully');
      
      // Store email for password setup
      localStorage.setItem('pendingEmail', email);
      
      navigate('/password-setup', { state: { email } });
    } catch (error) {
      console.error('OTP verification failed:', error);
      setError(error.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = () => {
    // In a real app, this would resend the OTP
    console.log('Resending OTP to:', email);
    setError('');
    // For demo purposes, just show a message
    alert('OTP resent! Use 123456 for testing.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <BackendStatus />
        
        <div>
          <div className="mx-auto flex items-center justify-center">
            <img src={brandLogo} alt="Dhoondh" className="h-10 w-auto" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-primary-black">
            Verify Your Email
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            We've sent a 6-digit code to <strong>{email}</strong>
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input
              label="Enter OTP"
              name="otp"
              type="text"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
                setError('');
              }}
              error={error}
              required
              placeholder="123456"
              maxLength={6}
              className="text-center text-2xl tracking-widest"
            />
            
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Didn't receive the code?{' '}
                <button
                  type="button"
                  onClick={handleResendOTP}
                  className="font-medium text-primary-lightGreen hover:text-primary-black transition-colors duration-300"
                >
                  Resend OTP
                </button>
              </p>
            </div>
          </div>

          <div>
            <Button
              type="submit"
              className="w-full"
              loading={loading}
              disabled={loading || otp.length !== 6}
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              For testing, use OTP: <strong>123456</strong>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OTPVerify;
