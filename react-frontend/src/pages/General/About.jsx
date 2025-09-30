import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import useScrollToTop from '../../hooks/useScrollToTop';

const About = () => {
  // Scroll to top when component mounts
  useScrollToTop();

  const teamMembers = [
    {
      name: 'Rishab Jain',
      role: 'CEO & Founder',
      bio: 'Visionary leader passionate about connecting talent with opportunity and revolutionizing job discovery.',
      image: 'RJ',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Niraj',
      role: 'CTO',
      bio: 'Technology expert building the future of job matching with cutting-edge AI and machine learning solutions.',
      image: 'N',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Vasu Rastogi',
      role: 'Head of Product',
      bio: 'Product strategist focused on creating intuitive user experiences that make job discovery seamless.',
      image: 'VR',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Krishnaraj',
      role: 'Head of Engineering',
      bio: 'Full-stack architect with expertise in scalable systems, leading our technical infrastructure development.',
      image: 'K',
      linkedin: '#',
      twitter: '#'
    },
    {
      name: 'Sameer',
      role: 'Head of Operations',
      bio: 'Operations specialist ensuring smooth operations across all touchpoints and driving operational excellence.',
      image: 'S',
      linkedin: '#',
      twitter: '#'
    }
  ];

  const values = [
    {
      title: 'Innovation First',
      description: 'We constantly push boundaries to create better solutions for job seekers and employers.',
      icon: <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
    },
    {
      title: 'User-Centric',
      description: 'Every decision we make is guided by what\'s best for our users and their success.',
      icon: <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
    },
    {
      title: 'Transparency',
      description: 'We believe in open communication and honest relationships with all our stakeholders.',
      icon: <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    },
    {
      title: 'Growth Mindset',
      description: 'We embrace challenges and see them as opportunities to learn and improve.',
      icon: <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
    }
  ];

  const stats = [
    { number: 'Growing', label: 'Active Community', description: 'Job seekers and employers' },
    { number: 'Quality', label: 'Job Postings', description: 'Curated opportunities' },
    { number: 'Trusted', label: 'Companies', description: 'Verified employers' },
    { number: 'High', label: 'Success Rate', description: 'Successful matches' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-primary-teaGreen/5 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 md:pt-24 pb-16">
        {/* Background decorations */}
        <div className="absolute -top-20 -right-20 h-64 w-64 md:h-96 md:w-96 rounded-full bg-primary-teaGreen/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-16 -left-16 h-64 w-64 md:h-96 md:w-96 rounded-full bg-primary-lightGreen/15 blur-3xl animate-pulse" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary-teaGreen/30 text-primary-black mb-6 border border-primary-teaGreen/40">
              About Dhoondh
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-primary-black mb-6 leading-tight">
              Building the Future of
              <br className="hidden sm:block" />
              <span className="text-primary-teaGreen"> Job Discovery</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              We're revolutionizing how people find their dream jobs and companies discover exceptional talent. 
              Our AI-powered platform creates meaningful connections that drive success for everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/jobs">
                <Button size="lg" className="px-8 py-4 text-lg">
                  Explore Jobs
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-black mb-2 group-hover:text-primary-teaGreen transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base font-semibold text-gray-700 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs md:text-sm text-gray-500">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-black mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To bridge the gap between talented professionals and innovative companies, 
                creating meaningful connections that drive success for both parties. We believe 
                that everyone deserves to find work they love, and every company deserves to 
                find the talent they need to grow.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our platform uses cutting-edge AI technology to match the right people with 
                the right opportunities, making job discovery faster, smarter, and more effective.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register">
                  <Button size="md" className="px-6 py-3">
                    Join Our Community
                  </Button>
                </Link>
                <Link to="/jobs">
                  <Button variant="outline" size="md" className="px-6 py-3">
                    Browse Opportunities
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-teaGreen/20 to-primary-lightGreen/20 rounded-3xl p-8 md:p-12">
                <div className="text-center">
                  <div className="text-6xl md:text-7xl font-bold text-primary-black mb-4">2024</div>
                  <div className="text-xl text-gray-600 mb-6">Founded</div>
                  <div className="text-lg text-gray-700">
                    Born from a vision to transform how India works
                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-lightGreen/30 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary-teaGreen/40 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-black mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do and shape our company culture.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group text-center">
                <div className="w-16 h-16 bg-primary-teaGreen/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-teaGreen/30 transition-colors duration-300">
                  <div className="text-primary-black">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-primary-black mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-black mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The passionate individuals behind Dhoondh, working together to revolutionize job discovery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="group bg-white/90 backdrop-blur border border-gray-100 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-lightGreen to-primary-teaGreen rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-primary-black font-bold text-xl">
                      {member.image}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-primary-black mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary-teaGreen font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>
                  <div className="flex justify-center space-x-3">
                    <a href={member.linkedin} className="text-gray-400 hover:text-primary-teaGreen transition-colors duration-300">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                    <a href={member.twitter} className="text-gray-400 hover:text-primary-teaGreen transition-colors duration-300">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-teaGreen/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-primary-teaGreen/30 to-primary-lightGreen/20 p-8 md:p-12 lg:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-black mb-4">
              Ready to Join Our Journey?
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Whether you're looking for your next opportunity or seeking exceptional talent, 
              Dhoondh is here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="px-8 py-4 text-lg">
                  Get Started Today
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="px-8 py-4 text-lg border-primary-black text-primary-black hover:bg-primary-black hover:text-white">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
