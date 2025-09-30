import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const Services = () => {
  const services = [
    {
      title: 'Job Posting',
      description: 'Post unlimited job openings and reach thousands of qualified candidates.',
      features: ['Unlimited job posts', 'Advanced filtering', 'Application tracking', 'Analytics dashboard'],
      price: 'Free',
      popular: false
    },
    {
      title: 'Premium Hiring',
      description: 'Get priority placement and advanced recruitment tools.',
      features: ['Priority job placement', 'Advanced analytics', 'Dedicated support', 'Custom branding'],
      price: '₹2,999/month',
      popular: true
    },
    {
      title: 'Enterprise Solution',
      description: 'Complete recruitment management for large organizations.',
      features: ['Unlimited everything', 'API access', 'Custom integrations', '24/7 support'],
      price: 'Custom',
      popular: false
    }
  ];

  const features = [
    {
      icon: '🎯',
      title: 'Smart Matching',
      description: 'Our AI-powered system matches the right candidates with the right jobs.'
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Track your hiring metrics and optimize your recruitment process.'
    },
    {
      icon: '🔍',
      title: 'Advanced Search',
      description: 'Find candidates with specific skills and experience using our powerful search.'
    },
    {
      icon: '📱',
      title: 'Mobile App',
      description: 'Manage your hiring process on the go with our mobile application.'
    },
    {
      icon: '🔒',
      title: 'Secure Platform',
      description: 'Your data is protected with enterprise-grade security measures.'
    },
    {
      icon: '⚡',
      title: 'Fast Processing',
      description: 'Get your job postings live within 24-48 hours of submission.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive recruitment solutions designed to help you find the best talent 
              and streamline your hiring process.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
          <p className="text-lg text-gray-600">Select the perfect plan for your hiring needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                service.popular ? 'ring-2 ring-primary-lightGreen' : ''
              }`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-lightGreen text-primary-black px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-4xl font-bold text-primary-black">{service.price}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  service.popular 
                    ? 'bg-primary-lightGreen text-primary-black hover:bg-primary-teaGreen' 
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                {service.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Dhoondh?</h2>
            <p className="text-lg text-gray-600">Powerful features that make recruitment effortless</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-lightGreen to-primary-teaGreen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-primary-black mb-4">
              Ready to Transform Your Hiring?
            </h2>
            <p className="text-xl text-primary-black/80 mb-8">
              Join thousands of companies already using Dhoondh to find their perfect candidates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-primary-black text-white hover:bg-gray-800">
                  Get Started Free
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-black text-primary-black hover:bg-primary-black hover:text-white">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
