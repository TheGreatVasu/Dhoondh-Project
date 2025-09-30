import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';

const UserProfileSummary = () => {
  // Mock data - in real app, this would come from API/context
  const profileData = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    profilePhoto: null,
    professionalHeadline: 'Senior React Developer with 5+ years experience',
    careerObjective: 'Passionate full-stack developer with expertise in modern web technologies. Seeking challenging opportunities to contribute to innovative projects and grow professionally.',
    keySkills: ['React', 'Node.js', 'JavaScript', 'TypeScript', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL'],
    languages: [
      { language: 'English', proficiency: 'native' },
      { language: 'Hindi', proficiency: 'native' },
      { language: 'Spanish', proficiency: 'intermediate' }
    ],
    availability: '2-weeks',
    currentAddress1: '123 Tech Park, Sector 5',
    currentCity: 'Mumbai',
    currentState: 'Maharashtra',
    currentPincode: '400001',
    currentCountry: 'India',
    emergencyContactName: 'Jane Doe',
    emergencyContactPhone: '+91 98765 43211',
    emergencyContactRelation: 'Spouse',
    education: [
      {
        id: 1,
        institution: 'Indian Institute of Technology, Mumbai',
        degree: 'Bachelor of Technology',
        field: 'Computer Science',
        year: '2018',
        gpa: '8.5/10',
        achievements: 'Dean\'s List, Final Year Project Award'
      },
      {
        id: 2,
        institution: 'Stanford University',
        degree: 'Master of Science',
        field: 'Software Engineering',
        year: '2020',
        gpa: '3.8/4.0',
        achievements: 'Research Assistant, Published 2 papers'
      }
    ],
    certifications: ['AWS Certified Developer', 'Google Analytics Certified', 'Scrum Master Certification'],
    experience: [
      {
        id: 1,
        company: 'TechCorp Solutions',
        position: 'Senior React Developer',
        startDate: '2022-01-15',
        endDate: '',
        current: true,
        location: 'Mumbai, India',
        responsibilities: 'Lead frontend development for enterprise applications, mentor junior developers, implement best practices',
        achievements: 'Improved application performance by 40%, led team of 5 developers, delivered 3 major projects on time',
        salary: '12 LPA'
      },
      {
        id: 2,
        company: 'StartupXYZ',
        position: 'Full Stack Developer',
        startDate: '2020-06-01',
        endDate: '2021-12-31',
        current: false,
        location: 'Bangalore, India',
        responsibilities: 'Developed end-to-end web applications, worked with React, Node.js, and MongoDB',
        achievements: 'Built scalable e-commerce platform, increased user engagement by 60%',
        salary: '8 LPA'
      }
    ],
    expectedSalary: '15',
    noticePeriod: '2-months',
    resume: { name: 'John_Doe_Resume.pdf' },
    coverLetter: 'I am a passionate developer with 5+ years of experience...',
    githubUrl: 'https://github.com/johndoe',
    linkedinUrl: 'https://linkedin.com/in/johndoe',
    portfolioUrl: 'https://johndoe.dev',
    workSamples: [
      { name: 'E-commerce Platform.pdf' },
      { name: 'Dashboard Design.png' }
    ],
    preferredJobTypes: ['Full-time', 'Contract'],
    preferredWorkModes: ['Remote', 'Hybrid'],
    preferredLocations: 'Mumbai, Bangalore, Remote',
    preferredIndustries: ['Technology', 'Finance'],
    minExpectedSalary: '12',
    maxExpectedSalary: '20',
    profileVisibility: true,
    contactInfoVisible: true,
    profileCompletion: 95
  };

  const getProficiencyColor = (proficiency) => {
    switch (proficiency) {
      case 'native': return 'bg-green-100 text-green-800';
      case 'advanced': return 'bg-blue-100 text-blue-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'beginner': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAvailabilityText = (availability) => {
    switch (availability) {
      case 'immediate': return 'Immediate';
      case '2-weeks': return '2 weeks notice';
      case '1-month': return '1 month notice';
      case '2-months': return '2 months notice';
      case '3-months': return '3 months notice';
      default: return 'Not specified';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
            <p className="text-gray-600">Complete overview of your professional profile</p>
          </div>
          <div className="flex space-x-3">
            <Link to="/user/profile/edit">
              <Button variant="outline">Edit Profile</Button>
            </Link>
            <Button>Download Resume</Button>
          </div>
        </div>
        
        {/* Profile Completion */}
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Profile Completion</h2>
            <span className="text-sm text-gray-500">{profileData.profileCompletion}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-primary-lightGreen to-primary-teaGreen h-3 rounded-full transition-all duration-500"
              style={{ width: `${profileData.profileCompletion}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600">
            {profileData.profileCompletion < 100 
              ? 'Complete the remaining sections to increase your profile visibility'
              : 'Your profile is complete and visible to recruiters!'
            }
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Personal Info & Contact */}
        <div className="lg:col-span-1 space-y-6">
          {/* Profile Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center">
              <Avatar
                name={`${profileData.firstName} ${profileData.lastName}`}
                size="2xl"
                src={profileData.profilePhoto}
                className="mx-auto mb-4"
              />
              <h2 className="text-xl font-bold text-gray-900">{profileData.firstName} {profileData.lastName}</h2>
              <p className="text-gray-600 mb-2">{profileData.professionalHeadline}</p>
              <Badge variant="primary" className="mb-4">
                {getAvailabilityText(profileData.availability)}
              </Badge>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-gray-600">{profileData.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm text-gray-600">{profileData.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm text-gray-600">
                  {profileData.currentCity}, {profileData.currentState}
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Online Presence</h3>
              <div className="space-y-2">
                {profileData.githubUrl && (
                  <a href={profileData.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <span>GitHub</span>
                  </a>
                )}
                {profileData.linkedinUrl && (
                  <a href={profileData.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                )}
                {profileData.portfolioUrl && (
                  <a href={profileData.portfolioUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span>Portfolio</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profileData.keySkills.map((skill, index) => (
                <Badge key={index} variant="secondary" size="sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Languages</h3>
            <div className="space-y-3">
              {profileData.languages.map((lang, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-gray-900">{lang.language}</span>
                  <Badge variant="info" size="sm" className={getProficiencyColor(lang.proficiency)}>
                    {lang.proficiency}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Professional Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Career Objective */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Career Objective</h3>
            <p className="text-gray-700 leading-relaxed">{profileData.careerObjective}</p>
          </div>

          {/* Work Experience */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Experience</h3>
            <div className="space-y-6">
              {profileData.experience.map((exp, index) => (
                <div key={exp.id} className="border-l-4 border-primary-lightGreen pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">{exp.position}</h4>
                      <p className="text-sm text-gray-600">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">
                        {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - 
                        {exp.current ? ' Present' : new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </p>
                      <p className="text-xs text-gray-500">{exp.location}</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-700 mb-2">
                    <p className="font-medium mb-1">Responsibilities:</p>
                    <p>{exp.responsibilities}</p>
                  </div>
                  <div className="text-sm text-gray-700">
                    <p className="font-medium mb-1">Key Achievements:</p>
                    <p>{exp.achievements}</p>
                  </div>
                  {exp.salary && (
                    <p className="text-sm text-gray-600 mt-2">Salary: {exp.salary}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Education</h3>
            <div className="space-y-4">
              {profileData.education.map((edu, index) => (
                <div key={edu.id} className="border-l-4 border-primary-teaGreen pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">{edu.degree} in {edu.field}</h4>
                      <p className="text-sm text-gray-600">{edu.institution}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{edu.year}</p>
                      <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>
                    </div>
                  </div>
                  {edu.achievements && (
                    <p className="text-sm text-gray-700">{edu.achievements}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          {profileData.certifications.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Certifications</h3>
              <div className="space-y-2">
                {profileData.certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-gray-700">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Job Preferences */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Job Types</h4>
                <div className="flex flex-wrap gap-2">
                  {profileData.preferredJobTypes.map((type, index) => (
                    <Badge key={index} variant="outline" size="sm">{type}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Work Modes</h4>
                <div className="flex flex-wrap gap-2">
                  {profileData.preferredWorkModes.map((mode, index) => (
                    <Badge key={index} variant="outline" size="sm">{mode}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Locations</h4>
                <p className="text-sm text-gray-600">{profileData.preferredLocations}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Salary Range</h4>
                <p className="text-sm text-gray-600">
                  ₹{profileData.minExpectedSalary}L - ₹{profileData.maxExpectedSalary}L LPA
                </p>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Documents & Portfolio</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-gray-700">{profileData.resume.name}</span>
                </div>
                <Button size="sm" variant="outline">Download</Button>
              </div>
              
              {profileData.workSamples.map((sample, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-gray-700">{sample.name}</span>
                  </div>
                  <Button size="sm" variant="outline">View</Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileSummary;
