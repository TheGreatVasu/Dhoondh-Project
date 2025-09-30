import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/ui/Button';

const sampleJob = {
  id: 1,
  title: 'Senior Frontend Engineer',
  location: 'Remote • India',
  type: 'Full-time',
  salary: '₹22L – ₹35L CTC',
  experience: '5+ years',
  posted: '2 days ago',
  company: {
    name: 'GreenStack Labs',
    website: 'https://example.com',
    logoBg: 'bg-primary-teaGreen',
    about:
      'GreenStack Labs builds planet-friendly software used by millions. Our engineering culture values craft, ownership and a growth mindset.',
    size: '200–500',
    industry: 'SaaS • Sustainability',
    hq: 'Bengaluru',
  },
  description:
    'We are looking for a Senior Frontend Engineer to build delightful web experiences. You will lead projects, mentor developers and collaborate closely with design and product.',
  responsibilities: [
    'Own features end‑to‑end from discovery to rollout',
    'Build accessible, performant UIs with React',
    'Collaborate with designers to refine UX',
    'Write clean, testable code and review PRs',
  ],
  requirements: [
    '5+ years of frontend experience (React preferred)',
    'Strong HTML/CSS/JS fundamentals',
    'Experience with state management and REST/GraphQL',
    'Understanding of performance and accessibility',
  ],
  niceToHave: [
    'SSR/Next.js experience',
    'Design systems or component libraries',
    'Testing with Jest/RTL',
  ],
  process: [
    'Intro chat (20 min)',
    'Technical interview + pair programming',
    'System design + product walkthrough',
    'Final culture fit chat',
    'Offer',
  ],
  contact: {
    email: 'careers@greenstack.example',
    recruiter: 'Ayesha Khan',
  },
  similar: [
    { id: 2, title: 'Frontend Engineer', company: 'Dhoondh', location: 'Remote', type: 'Full‑time' },
    { id: 3, title: 'UI Engineer', company: 'BrightHub', location: 'Delhi NCR', type: 'Hybrid' },
    { id: 4, title: 'React Native Dev', company: 'Healthly', location: 'Remote', type: 'Contract' },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'CSS', 'JavaScript'],
  benefits: [
    'Competitive salary and equity',
    'Health insurance and wellness programs',
    'Flexible work arrangements',
    'Professional development budget',
    'Team building events',
  ],
};

const Stat = ({ label, value, icon }) => (
  <div className="rounded-xl bg-white/90 backdrop-blur border border-gray-100 p-4 text-center hover:shadow-lg transition-shadow">
    {icon && <div className="mb-2 flex justify-center">{icon}</div>}
    <div className="text-sm text-gray-500">{label}</div>
    <div className="mt-1 text-lg font-semibold text-primary-black">{value}</div>
  </div>
);

const Section = ({ title, children, className = "" }) => (
  <section className={`rounded-2xl bg-white/90 backdrop-blur border border-gray-100 p-6 ${className}`}>
    <h3 className="text-xl font-bold text-primary-black mb-4">{title}</h3>
    {children}
  </section>
);

const SkillTag = ({ skill }) => (
  <span className="inline-block px-3 py-1 bg-primary-teaGreen/20 text-primary-black text-sm font-medium rounded-full">
    {skill}
  </span>
);

export default function Jobs() {
  const job = sampleJob;
  const [activeTab, setActiveTab] = useState('description');
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'requirements', label: 'Requirements' },
    { id: 'benefits', label: 'Benefits' },
    { id: 'process', label: 'Process' },
  ];

  const handleStartApplication = () => {
    if (!isAuthenticated) {
      // Redirect to login with return URL
      navigate('/login', { 
        state: { 
          from: `/jobs/${job.id}`,
          message: 'Please log in to apply for this job'
        } 
      });
      return;
    }

    // Check if user has the right role (only users can apply)
    if (user?.role !== 'user') {
      alert('Only users can apply for jobs. Please switch to a user account.');
      return;
    }

    // Navigate to application form with job ID
    navigate(`/user/apply/${job.id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-primary-teaGreen/5 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 md:pt-24 pb-12">
        {/* Background decorations */}
        <div className="absolute -top-20 -right-20 h-64 w-64 md:h-96 md:w-96 rounded-full bg-primary-teaGreen/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-16 -left-16 h-64 w-64 md:h-96 md:w-96 rounded-full bg-primary-lightGreen/15 blur-3xl animate-pulse" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="rounded-3xl bg-white/90 backdrop-blur border border-gray-100 p-6 md:p-8 mb-8 shadow-xl">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className={`h-16 w-16 md:h-20 md:w-20 rounded-2xl ${job.company.logoBg} flex items-center justify-center font-extrabold text-primary-black text-xl md:text-2xl`}>
                G
              </div>
              <div className="flex-1">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-primary-black mb-2">{job.title}</h1>
                    <div className="text-gray-600 text-lg mb-4">
                      {job.company.name} • {job.location} • {job.type}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.skills.map((skill, idx) => (
                        <SkillTag key={idx} skill={skill} />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      size="lg" 
                      className="px-8 py-3 text-lg font-semibold"
                      onClick={handleStartApplication}
                    >
                      Apply Now
                    </Button>
                    <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
                      Save Job
                    </Button>
                  </div>
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <Stat 
                    label="Salary" 
                    value={job.salary}
                    icon={<svg className="h-5 w-5 text-primary-teaGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" /></svg>}
                  />
                  <Stat 
                    label="Experience" 
                    value={job.experience}
                    icon={<svg className="h-5 w-5 text-primary-teaGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" /></svg>}
                  />
                  <Stat 
                    label="Posted" 
                    value={job.posted}
                    icon={<svg className="h-5 w-5 text-primary-teaGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                  />
                  <Stat 
                    label="Industry" 
                    value={job.company.industry}
                    icon={<svg className="h-5 w-5 text-primary-teaGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-2 border-b border-gray-200">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-primary-teaGreen text-primary-teaGreen'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="space-y-6">
                {activeTab === 'description' && (
                  <>
                    <Section title="About this role">
                      <p className="text-gray-700 leading-relaxed text-lg">{job.description}</p>
                    </Section>

                    <Section title="What you'll do">
                      <ul className="space-y-3 text-gray-700">
                        {job.responsibilities.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-primary-lightGreen flex-shrink-0" />
                            <span className="text-base">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Section>
                  </>
                )}

                {activeTab === 'requirements' && (
                  <>
                    <Section title="Required skills">
                      <ul className="space-y-3 text-gray-700">
                        {job.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-primary-lightGreen flex-shrink-0" />
                            <span className="text-base">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </Section>

                    <Section title="Nice to have">
                      <ul className="space-y-2 text-gray-700">
                        {job.niceToHave.map((n, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                            <span className="text-base">{n}</span>
                          </li>
                        ))}
                      </ul>
                    </Section>
                  </>
                )}

                {activeTab === 'benefits' && (
                  <Section title="What we offer">
                    <ul className="space-y-3 text-gray-700">
                      {job.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="mt-1.5 h-2 w-2 rounded-full bg-primary-lightGreen flex-shrink-0" />
                          <span className="text-base">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </Section>
                )}

                {activeTab === 'process' && (
                  <Section title="Hiring process">
                    <div className="space-y-4">
                      {job.process.map((step, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-primary-teaGreen/20 text-primary-black rounded-full flex items-center justify-center font-semibold text-sm">
                            {idx + 1}
                          </div>
                          <div className="text-gray-700 text-base">{step}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6">
                      <Button 
                        size="lg" 
                        className="px-8 py-3 text-lg"
                        onClick={handleStartApplication}
                      >
                        Start Application
                      </Button>
                    </div>
                  </Section>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Section title="Company information">
                <div className="text-gray-700 leading-relaxed mb-4">{job.company.about}</div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <Stat label="Company size" value={job.company.size} />
                  <Stat label="Headquarters" value={job.company.hq} />
                </div>
                <a href={job.company.website} target="_blank" rel="noreferrer" className="inline-block">
                  <Button variant="outline" size="sm" className="w-full">
                    Visit Website
                  </Button>
                </a>
              </Section>

              <Section title="Contact">
                <div className="space-y-3">
                  <div className="text-gray-700">
                    <span className="font-medium text-primary-black">Recruiter:</span> {job.contact.recruiter}
                  </div>
                  <div className="text-gray-700">
                    <span className="font-medium text-primary-black">Email:</span>
                    <a className="text-primary-teaGreen hover:underline ml-1 break-all" href={`mailto:${job.contact.email}`}>
                      {job.contact.email}
                    </a>
                  </div>
                </div>
              </Section>

              <Section title="Similar jobs">
                <div className="space-y-3">
                  {job.similar.map((s) => (
                    <Link key={s.id} to={`/jobs/${s.id}`} className="block">
                      <div className="rounded-xl border border-gray-100 p-4 hover:bg-primary-teaGreen/10 hover:border-primary-teaGreen/30 transition-all">
                        <div className="font-semibold text-primary-black mb-1">{s.title}</div>
                        <div className="text-sm text-gray-600">{s.company} • {s.location} • {s.type}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


