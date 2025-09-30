import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import useScrollToTop from '../../hooks/useScrollToTop';
import dhoondhLogo from '../../assets/dhoondh2-logo.png';

const Home = () => {
  // Scroll to top when component mounts
  useScrollToTop();

  // Simple in-view animation hook
  const useInView = () => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, []);
    return [ref, visible];
  };

  const FeatureCard = ({ icon, title, description, delay = 0 }) => {
    const [ref, visible] = useInView();
    return (
      <div ref={ref} className={`group relative transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${delay}ms` }}>
        <div className="relative rounded-2xl p-6 md:p-8 bg-white/90 backdrop-blur border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02]">
          <div className="mb-4 inline-flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-xl bg-primary-teaGreen group-hover:bg-primary-lightGreen transition-colors duration-300">
            {icon}
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-primary-black mb-3">{title}</h3>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">{description}</p>
        </div>
      </div>
    );
  };

  const AudienceCard = ({ icon, title, points, delay = 0 }) => {
    const [ref, visible] = useInView();
    return (
      <div ref={ref} className={`group relative transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${delay}ms` }}>
        <div className="relative rounded-2xl p-6 md:p-8 bg-white/90 backdrop-blur border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02]">
          <div className="mb-4 inline-flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-xl bg-primary-teaGreen group-hover:bg-primary-lightGreen transition-colors duration-300">
            {icon}
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-primary-black mb-4">{title}</h3>
          <ul className="space-y-3 text-gray-700">
            {points.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1.5 inline-block h-2 w-2 rounded-full bg-primary-lightGreen flex-shrink-0" />
                <span className="text-sm md:text-base">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-primary-teaGreen/5 to-white dark:from-gray-900 dark:via-primary-teaGreen/10 dark:to-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 md:pt-24 bg-gradient-to-br from-primary-teaGreen/10 via-white to-primary-lightGreen/5 dark:from-primary-teaGreen/20 dark:via-gray-800 dark:to-primary-lightGreen/10">
        {/* Background decorations */}
        <div className="absolute -top-20 -right-20 h-64 w-64 md:h-96 md:w-96 rounded-full bg-primary-teaGreen/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-16 -left-16 h-64 w-64 md:h-96 md:w-96 rounded-full bg-primary-lightGreen/15 blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary-teaGreen/5 blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        
        {/* Additional background elements */}
        <div className="absolute top-32 right-1/4 w-32 h-32 rounded-full bg-primary-lightGreen/10 blur-2xl animate-pulse" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-32 left-1/4 w-24 h-24 rounded-full bg-primary-teaGreen/15 blur-2xl animate-pulse" style={{animationDelay: '3s'}} />
        <div className="absolute top-1/3 right-1/3 w-16 h-16 rounded-full bg-primary-lightGreen/20 blur-xl animate-pulse" style={{animationDelay: '0.5s'}} />
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-2 h-2 bg-primary-teaGreen rounded-full"></div>
          <div className="absolute top-32 left-40 w-1 h-1 bg-primary-lightGreen rounded-full"></div>
          <div className="absolute top-40 left-60 w-1.5 h-1.5 bg-primary-teaGreen rounded-full"></div>
          <div className="absolute top-60 left-80 w-1 h-1 bg-primary-lightGreen rounded-full"></div>
          <div className="absolute top-80 left-100 w-2 h-2 bg-primary-teaGreen rounded-full"></div>
          <div className="absolute top-100 left-120 w-1 h-1 bg-primary-lightGreen rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
          <div className="text-center">
            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <div className="relative group">
                <img
                  src={dhoondhLogo}
                  alt="Dhoondh Logo"
                  className="h-16 md:h-20 lg:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
                {/* Logo glow effect */}
                <div className="absolute inset-0 bg-primary-teaGreen/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            </div>
            
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary-teaGreen/30 text-primary-black mb-6 border border-primary-teaGreen/40">
            Your career journey starts here
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary-black dark:text-white mb-6 leading-tight">
              Find your next role.<br className="hidden sm:block" />
              <span className="text-primary-teaGreen"> Build your dream team.</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-300 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed">
              Smart search, verified profiles, and real‑time updates. Built for candidates and companies that value speed and clarity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to="/jobs">
                <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary-lightGreen/30 hover:shadow-primary-lightGreen/50 transition-all">
                  Browse Jobs
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-primary-lightGreen text-primary-black hover:bg-primary-teaGreen/30">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Company Search Section */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
                <h3 className="text-lg font-semibold text-primary-black mb-4 text-center">Search Companies</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Search for companies..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-lightGreen focus:outline-none transition-colors"
                    />
                  </div>
                  <Button className="px-6 py-3 whitespace-nowrap">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Search
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mt-3 text-center">
                  Find companies that match your career goals
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-primary-black mb-4">Why Choose Dhoondh?</h2>
            <p className="text-gray-600 text-base md:text-lg">Experience the future of job searching and hiring with our innovative platform.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <FeatureCard
              delay={0}
              title="AI-Powered Matching"
              icon={<svg className="h-6 w-6 md:h-8 md:w-8 text-primary-black" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>}
              description="Our advanced algorithms match the right candidates with the perfect opportunities based on skills, and experience"
            />
            <FeatureCard
              delay={100}
              title="Verified Profiles"
              icon={<svg className="h-6 w-6 md:h-8 md:w-8 text-primary-black" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
              description="All profiles are thoroughly verified to ensure authenticity and build trust between job seekers and employers."
            />
            <FeatureCard
              delay={200}
              title="Real-time Updates"
              icon={<svg className="h-6 w-6 md:h-8 md:w-8 text-primary-black" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
              description="Stay updated with instant notifications about application status, new job matches, and important updates."
            />
          </div>
        </div>
      </section>

      {/* Audiences section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-primary-black mb-4">Built for everyone</h2>
            <p className="text-gray-600 text-base md:text-lg">We make job hunting and hiring simple, effective, and delightful for all users.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <AudienceCard
              delay={0}
              title="For Job Seekers"
              icon={<svg className="h-6 w-6 md:h-8 md:w-8 text-primary-black" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>}
              points={[
                'AI‑assisted matches for your skills',
                'One profile → multiple applications',
                'Real‑time status updates',
                'Career guidance and tips'
              ]}
            />
            <AudienceCard
              delay={100}
              title="For Companies"
              icon={<svg className="h-6 w-6 md:h-8 md:w-8 text-primary-black" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>}
              points={[
                'Smart filters and ranked shortlists',
                'Verified candidates with rich profiles',
                'Collaborate with your hiring team',
                'Advanced analytics dashboard'
              ]}
            />
            <AudienceCard
              delay={200}
              title="For Recruiters"
              icon={<svg className="h-6 w-6 md:h-8 md:w-8 text-primary-black" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>}
              points={[
                'Manage pipelines across companies',
                'Bulk actions and messaging',
                'Insightful reports and exports',
                'Custom workflow automation'
              ]}
            />
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 md:py-24 bg-primary-teaGreen/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl md:rounded-3xl bg-primary-teaGreen/30 p-8 md:p-12 lg:p-16 border border-primary-teaGreen/40 backdrop-blur">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-black mb-4">Ready to get started?</h2>
                <p className="text-gray-700 text-base md:text-lg max-w-2xl">Create an account in minutes and start applying or posting jobs today. Join thousands of professionals who trust Dhoondh for their career growth.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <Link to="/register" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-primary-black text-white hover:bg-primary-black/90">
                    Create account
                  </Button>
                </Link>
                <Link to="/jobs" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-black text-primary-black hover:bg-primary-black hover:text-white">
                    Explore jobs
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
