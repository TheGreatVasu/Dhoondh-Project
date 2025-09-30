import React from 'react';
import { Link } from 'react-router-dom';
import logoImage from '../../assets/logo-top-left.png';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-primary-teaGreen/10 via-white to-primary-lightGreen/10 dark:bg-gradient-to-b dark:from-primary-lightGreen/10 dark:via-gray-900 dark:to-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src={logoImage} 
                alt="Dhoondh Logo" 
                className="h-8 md:h-9 w-auto object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="h-8 md:h-9 w-9 bg-primary-lightGreen rounded-xl flex items-center justify-center" style={{display: 'none'}}>
                <span className="text-primary-black font-bold text-lg">D</span>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-md">
              Connecting talented professionals with amazing opportunities. 
              Find your dream job or discover the perfect candidate for your company.
            </p>
            <div className="flex space-x-4">
              {/* X (Twitter) */}
              <a href="https://x.com/dhoondh" className="text-gray-500 hover:text-primary-black transition-colors" aria-label="X">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2H21l-6.56 7.494L22.5 22h-6.93l-4.53-5.953L5.8 22H3l7.03-8.022L1.5 2h7.01l4.09 5.41L18.244 2Zm-2.43 18.5h2.08L8.29 3.5H6.12l9.695 17Z"/>
                </svg>
              </a>
              {/* WhatsApp */}
              <a href="https://wa.me/918140243880" className="text-gray-500 hover:text-primary-black transition-colors" aria-label="WhatsApp">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.52 3.48A11.94 11.94 0 0012.06.03C5.64.03.45 5.22.45 11.64c0 2.05.54 4.05 1.57 5.82L.02 24l6.69-2.02a11.7 11.7 0 005.35 1.34h.01c6.43 0 11.62-5.19 11.62-11.61 0-3.1-1.21-6.02-3.17-8.23zM12.07 21.2h-.01a9.55 9.55 0 01-4.86-1.31l-.35-.2-3.97 1.2 1.18-3.86-.23-.36a9.6 9.6 0 01-1.45-5.23C2.38 6.41 6.45 2.34 12.06 2.34c2.57 0 4.98 1 6.8 2.82a9.53 9.53 0 012.8 6.78c0 5.61-4.57 10.26-10.59 9.26z"/>
                  <path d="M17.16 14.22c-.29-.14-1.72-.85-1.98-.95-.27-.1-.47-.14-.67.14-.2.29-.77.95-.94 1.15-.17.19-.35.21-.64.07-.29-.14-1.22-.45-2.33-1.44-.86-.77-1.44-1.72-1.6-2.01-.17-.29-.02-.45.12-.59.12-.12.29-.31.43-.46.15-.15.19-.26.29-.43.1-.19.05-.34-.02-.48-.07-.14-.67-1.62-.92-2.21-.24-.58-.48-.5-.67-.5l-.57-.01c-.2 0-.48.07-.73.34-.25.26-.96.94-.96 2.29s.98 2.66 1.12 2.85c.14.19 1.92 2.94 4.65 4.13.65.28 1.16.44 1.56.56.65.21 1.24.18 1.7.11.52-.08 1.72-.7 1.97-1.37.24-.67.24-1.23.17-1.37-.07-.14-.26-.22-.55-.36z"/>
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com/company/dhoondh" className="text-gray-500 hover:text-primary-black transition-colors" aria-label="LinkedIn">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* For Candidates */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary-black dark:text-white">For Candidates</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/jobs" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors">Browse Jobs</Link>
              </li>
              <li>
                <Link to="/user/profile" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors">Create Profile</Link>
              </li>
              <li>
                <Link to="/user/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors">Dashboard</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors">About Us</Link>
              </li>
            </ul>
          </div>

          {/* For Companies */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary-black dark:text-white">For Companies</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/company/register" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors">Register Company</Link>
              </li>
              <li>
                <Link to="/company/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors">Company Dashboard</Link>
              </li>
              <li>
                <Link to="/company/jobs/create" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors">Post a Job</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors">Contact Sales</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary-black dark:text-white">Stay in touch</h3>
            <ul className="space-y-2 mb-4">
              <li className="text-gray-600 dark:text-gray-300">Email: operations@dhoondh.in</li>
              <li className="text-gray-600 dark:text-gray-300">Phone: +91 81402 43880</li>
              <li className="text-gray-600 dark:text-gray-300">Address: Remote-first, India</li>
            </ul>
            <form
              className="flex w-full max-w-sm items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                // No-op subscription placeholder
              }}
            >
              <input
                type="email"
                required
                placeholder="Subscribe with your email"
                className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-lightGreen"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary-lightGreen px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              © 2025 Dhoondh. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white text-sm transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white text-sm transition-colors">
                Terms
              </Link>
              <Link to="/cookies" className="text-gray-600 dark:text-gray-300 hover:text-primary-black dark:hover:text-white text-sm transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
