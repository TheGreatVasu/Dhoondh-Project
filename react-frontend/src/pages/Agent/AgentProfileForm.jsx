import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormSteps } from '../../hooks/useFormSteps';
import Stepper from '../../components/ui/Stepper';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import brandLogo from '../../assets/dhoondh2-logo.png';

const AgentProfileForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const steps = [
    { title: 'Professional Info', description: 'Basic information and credentials' },
    { title: 'Experience', description: 'Work history and expertise' },
    { title: 'Services', description: 'Services offered and capabilities' },
    { title: 'Portfolio', description: 'Success stories and references' },
    { title: 'Verification', description: 'Document verification and settings' },
  ];

  const {
    currentStep,
    formData,
    nextStep,
    prevStep,
    updateFormData,
    isFirstStep,
    isLastStep,
  } = useFormSteps(steps);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      nextStep();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      prevStep();
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      console.log('Saving agent profile:', formData);
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/agent/profile');
    } catch (error) {
      console.error('Error saving agent profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const addCertification = () => {
    const newCert = {
      id: Date.now(),
      name: '',
      issuer: '',
      date: '',
      expiry: '',
      credentialId: ''
    };
    updateFormData({
      certifications: [...(formData.certifications || []), newCert]
    });
  };

  const removeCertification = (id) => {
    updateFormData({
      certifications: formData.certifications?.filter(cert => cert.id !== id) || []
    });
  };

  const addExperience = () => {
    const newExp = {
      id: Date.now(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: ''
    };
    updateFormData({
      experience: [...(formData.experience || []), newExp]
    });
  };

  const removeExperience = (id) => {
    updateFormData({
      experience: formData.experience?.filter(exp => exp.id !== id) || []
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Professional Information
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Professional Information</h3>
            
            {/* Profile Photo */}
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                {formData.profilePhoto ? (
                  <img src={URL.createObjectURL(formData.profilePhoto)} alt="Profile" className="w-24 h-24 rounded-full object-cover" />
                ) : (
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </div>
              <div>
                <label htmlFor="profile-photo" className="cursor-pointer">
                  <Button variant="outline" size="sm">Upload Photo</Button>
                </label>
                <input
                  id="profile-photo"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => updateFormData({ profilePhoto: e.target.files[0] })}
                />
                <p className="text-xs text-gray-500 mt-1">JPG, PNG up to 5MB</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                name="fullName"
                value={formData.fullName || ''}
                onChange={(e) => updateFormData({ fullName: e.target.value })}
                required
              />
              <Input
                label="Professional Title"
                name="professionalTitle"
                value={formData.professionalTitle || ''}
                onChange={(e) => updateFormData({ professionalTitle: e.target.value })}
                placeholder="e.g. Senior Recruitment Consultant"
                required
              />
              <Input
                label="Agency/Company Name"
                name="agencyName"
                value={formData.agencyName || ''}
                onChange={(e) => updateFormData({ agencyName: e.target.value })}
                required
              />
              <Input
                label="Years of Experience"
                name="yearsExperience"
                type="number"
                value={formData.yearsExperience || ''}
                onChange={(e) => updateFormData({ yearsExperience: e.target.value })}
                required
              />
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email || ''}
                onChange={(e) => updateFormData({ email: e.target.value })}
                required
              />
              <Input
                label="Phone"
                name="phone"
                value={formData.phone || ''}
                onChange={(e) => updateFormData({ phone: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Specialization Areas</label>
              <Input
                name="specializations"
                value={formData.specializations || ''}
                onChange={(e) => updateFormData({ specializations: e.target.value })}
                placeholder="e.g. IT Recruitment, Healthcare, Finance, Engineering"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Professional Summary</label>
              <textarea
                name="professionalSummary"
                rows={4}
                value={formData.professionalSummary || ''}
                onChange={(e) => updateFormData({ professionalSummary: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Tell us about your professional background and expertise..."
                required
              />
            </div>
          </div>
        );

      case 1: // Experience
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Professional Experience</h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addExperience}
              >
                Add Experience
              </Button>
            </div>

            <div className="space-y-6">
              {(formData.experience || []).map((exp, index) => (
                <div key={exp.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-md font-medium text-gray-900">Experience {index + 1}</h4>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeExperience(exp.id)}
                    >
                      Remove
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Company/Agency"
                      value={exp.company || ''}
                      onChange={(e) => {
                        const newExperience = [...(formData.experience || [])];
                        newExperience[index] = { ...exp, company: e.target.value };
                        updateFormData({ experience: newExperience });
                      }}
                    />
                    <Input
                      label="Position"
                      value={exp.position || ''}
                      onChange={(e) => {
                        const newExperience = [...(formData.experience || [])];
                        newExperience[index] = { ...exp, position: e.target.value };
                        updateFormData({ experience: newExperience });
                      }}
                    />
                    <Input
                      label="Start Date"
                      type="date"
                      value={exp.startDate || ''}
                      onChange={(e) => {
                        const newExperience = [...(formData.experience || [])];
                        newExperience[index] = { ...exp, startDate: e.target.value };
                        updateFormData({ experience: newExperience });
                      }}
                    />
                    <div className="flex items-center space-x-4">
                      <Input
                        label="End Date"
                        type="date"
                        value={exp.endDate || ''}
                        onChange={(e) => {
                          const newExperience = [...(formData.experience || [])];
                          newExperience[index] = { ...exp, endDate: e.target.value };
                          updateFormData({ experience: newExperience });
                        }}
                        disabled={exp.current}
                      />
                      <div className="flex items-center mt-6">
                        <input
                          type="checkbox"
                          checked={exp.current || false}
                          onChange={(e) => {
                            const newExperience = [...(formData.experience || [])];
                            newExperience[index] = { ...exp, current: e.target.checked };
                            updateFormData({ experience: newExperience });
                          }}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm text-gray-900">Currently working here</label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Job Description</label>
                      <textarea
                        rows={3}
                        value={exp.description || ''}
                        onChange={(e) => {
                          const newExperience = [...(formData.experience || [])];
                          newExperience[index] = { ...exp, description: e.target.value };
                          updateFormData({ experience: newExperience });
                        }}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Describe your role and responsibilities..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Key Achievements</label>
                      <textarea
                        rows={3}
                        value={exp.achievements || ''}
                        onChange={(e) => {
                          const newExperience = [...(formData.experience || [])];
                          newExperience[index] = { ...exp, achievements: e.target.value };
                          updateFormData({ experience: newExperience });
                        }}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Highlight your achievements and impact..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Certifications & Licenses</h4>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-600">Add your professional certifications</span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addCertification}
                >
                  Add Certification
                </Button>
              </div>
              
              <div className="space-y-4">
                {(formData.certifications || []).map((cert, index) => (
                  <div key={cert.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h5 className="text-sm font-medium text-gray-900">Certification {index + 1}</h5>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeCertification(cert.id)}
                      >
                        Remove
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Certification Name"
                        value={cert.name || ''}
                        onChange={(e) => {
                          const newCerts = [...(formData.certifications || [])];
                          newCerts[index] = { ...cert, name: e.target.value };
                          updateFormData({ certifications: newCerts });
                        }}
                        placeholder="e.g. Certified Professional Recruiter"
                      />
                      <Input
                        label="Issuing Organization"
                        value={cert.issuer || ''}
                        onChange={(e) => {
                          const newCerts = [...(formData.certifications || [])];
                          newCerts[index] = { ...cert, issuer: e.target.value };
                          updateFormData({ certifications: newCerts });
                        }}
                        placeholder="e.g. National Association of Personnel Services"
                      />
                      <Input
                        label="Issue Date"
                        type="date"
                        value={cert.date || ''}
                        onChange={(e) => {
                          const newCerts = [...(formData.certifications || [])];
                          newCerts[index] = { ...cert, date: e.target.value };
                          updateFormData({ certifications: newCerts });
                        }}
                      />
                      <Input
                        label="Expiry Date (if applicable)"
                        type="date"
                        value={cert.expiry || ''}
                        onChange={(e) => {
                          const newCerts = [...(formData.certifications || [])];
                          newCerts[index] = { ...cert, expiry: e.target.value };
                          updateFormData({ certifications: newCerts });
                        }}
                      />
                      <Input
                        label="Credential ID"
                        value={cert.credentialId || ''}
                        onChange={(e) => {
                          const newCerts = [...(formData.certifications || [])];
                          newCerts[index] = { ...cert, credentialId: e.target.value };
                          updateFormData({ certifications: newCerts });
                        }}
                        placeholder="e.g. CPR-12345"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 2: // Services
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Services & Capabilities</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Services Offered</label>
              <div className="space-y-2">
                {['Executive Search', 'Permanent Placement', 'Contract Staffing', 'Temporary Staffing', 'RPO Services', 'Consulting'].map((service) => (
                  <label key={service} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={(formData.servicesOffered || []).includes(service)}
                      onChange={(e) => {
                        const currentServices = formData.servicesOffered || [];
                        const newServices = e.target.checked
                          ? [...currentServices, service]
                          : currentServices.filter(s => s !== service);
                        updateFormData({ servicesOffered: newServices });
                      }}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">{service}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Industries Served</label>
              <Input
                name="industriesServed"
                value={formData.industriesServed || ''}
                onChange={(e) => updateFormData({ industriesServed: e.target.value })}
                placeholder="e.g. Technology, Healthcare, Finance, Manufacturing"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Geographic Coverage</label>
              <Input
                name="geographicCoverage"
                value={formData.geographicCoverage || ''}
                onChange={(e) => updateFormData({ geographicCoverage: e.target.value })}
                placeholder="e.g. Mumbai, Delhi, Bangalore, Pan India"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Fee Structure"
                name="feeStructure"
                value={formData.feeStructure || ''}
                onChange={(e) => updateFormData({ feeStructure: e.target.value })}
                placeholder="e.g. 15% of annual salary"
              />
              <Input
                label="Average Time to Fill"
                name="avgTimeToFill"
                value={formData.avgTimeToFill || ''}
                onChange={(e) => updateFormData({ avgTimeToFill: e.target.value })}
                placeholder="e.g. 30-45 days"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Working Hours</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Start Time"
                  name="startTime"
                  type="time"
                  value={formData.startTime || ''}
                  onChange={(e) => updateFormData({ startTime: e.target.value })}
                />
                <Input
                  label="End Time"
                  name="endTime"
                  type="time"
                  value={formData.endTime || ''}
                  onChange={(e) => updateFormData({ endTime: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
              <div className="space-y-2">
                {['Monday to Friday', 'Weekends Available', 'Evening Hours', 'Flexible Schedule'].map((availability) => (
                  <label key={availability} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={(formData.availability || []).includes(availability)}
                      onChange={(e) => {
                        const currentAvailability = formData.availability || [];
                        const newAvailability = e.target.checked
                          ? [...currentAvailability, availability]
                          : currentAvailability.filter(a => a !== availability);
                        updateFormData({ availability: newAvailability });
                      }}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">{availability}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );

      case 3: // Portfolio
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Portfolio & References</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Success Metrics</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Total Placements Made"
                  name="totalPlacements"
                  type="number"
                  value={formData.totalPlacements || ''}
                  onChange={(e) => updateFormData({ totalPlacements: e.target.value })}
                />
                <Input
                  label="Success Rate (%)"
                  name="successRate"
                  type="number"
                  value={formData.successRate || ''}
                  onChange={(e) => updateFormData({ successRate: e.target.value })}
                />
                <Input
                  label="Average Salary Placed"
                  name="avgSalaryPlaced"
                  value={formData.avgSalaryPlaced || ''}
                  onChange={(e) => updateFormData({ avgSalaryPlaced: e.target.value })}
                  placeholder="e.g. 8-15 LPA"
                />
                <Input
                  label="Client Retention Rate (%)"
                  name="clientRetentionRate"
                  type="number"
                  value={formData.clientRetentionRate || ''}
                  onChange={(e) => updateFormData({ clientRetentionRate: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Client Testimonials</label>
              <textarea
                name="testimonials"
                rows={4}
                value={formData.testimonials || ''}
                onChange={(e) => updateFormData({ testimonials: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Share client testimonials and feedback..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notable Placements</label>
              <textarea
                name="notablePlacements"
                rows={4}
                value={formData.notablePlacements || ''}
                onChange={(e) => updateFormData({ notablePlacements: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Describe your most successful placements and achievements..."
              />
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Professional References</h4>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Reference 1 Name"
                    name="ref1Name"
                    value={formData.ref1Name || ''}
                    onChange={(e) => updateFormData({ ref1Name: e.target.value })}
                  />
                  <Input
                    label="Reference 1 Company"
                    name="ref1Company"
                    value={formData.ref1Company || ''}
                    onChange={(e) => updateFormData({ ref1Company: e.target.value })}
                  />
                  <Input
                    label="Reference 1 Email"
                    name="ref1Email"
                    type="email"
                    value={formData.ref1Email || ''}
                    onChange={(e) => updateFormData({ ref1Email: e.target.value })}
                  />
                  <Input
                    label="Reference 1 Phone"
                    name="ref1Phone"
                    value={formData.ref1Phone || ''}
                    onChange={(e) => updateFormData({ ref1Phone: e.target.value })}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Reference 2 Name"
                    name="ref2Name"
                    value={formData.ref2Name || ''}
                    onChange={(e) => updateFormData({ ref2Name: e.target.value })}
                  />
                  <Input
                    label="Reference 2 Company"
                    name="ref2Company"
                    value={formData.ref2Company || ''}
                    onChange={(e) => updateFormData({ ref2Company: e.target.value })}
                  />
                  <Input
                    label="Reference 2 Email"
                    name="ref2Email"
                    type="email"
                    value={formData.ref2Email || ''}
                    onChange={(e) => updateFormData({ ref2Email: e.target.value })}
                  />
                  <Input
                    label="Reference 2 Phone"
                    name="ref2Phone"
                    value={formData.ref2Phone || ''}
                    onChange={(e) => updateFormData({ ref2Phone: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 4: // Verification
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Verification & Settings</h3>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">
                    Verification Required
                  </h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>Your agent profile will be reviewed and verified within 24-48 hours. You'll receive an email notification once verification is complete.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Identity Verification Documents</h4>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-4">
                    <label htmlFor="id-proof" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        Government ID Proof
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">
                        Aadhar Card, Passport, or Driver's License
                      </span>
                    </label>
                    <input
                      id="id-proof"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="sr-only"
                      onChange={(e) => updateFormData({ idProof: e.target.files[0] })}
                    />
                  </div>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-4">
                    <label htmlFor="address-proof" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        Address Proof
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">
                        Utility bill or bank statement
                      </span>
                    </label>
                    <input
                      id="address-proof"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="sr-only"
                      onChange={(e) => updateFormData({ addressProof: e.target.files[0] })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Account Settings</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-sm font-medium text-gray-900">Profile Visibility</h5>
                    <p className="text-sm text-gray-500">Make your profile visible to companies</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.profileVisibility || false}
                      onChange={(e) => updateFormData({ profileVisibility: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-sm font-medium text-gray-900">Email Notifications</h5>
                    <p className="text-sm text-gray-500">Receive notifications about new opportunities</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.emailNotifications || false}
                      onChange={(e) => updateFormData({ emailNotifications: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center justify-center mb-4">
          <img src={brandLogo} alt="Dhoondh" className="h-10 w-auto" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Complete Agent Profile</h1>
        <p className="text-gray-600 text-center">Build your professional profile to connect with companies and showcase your expertise</p>
      </div>

      <div className="mb-8">
        <Stepper
          steps={steps}
          currentStep={currentStep}
          onStepClick={(step) => {
            if (step <= currentStep) {
              // Navigate to step
            }
          }}
        />
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        {renderStepContent()}

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={isFirstStep}
          >
            Previous
          </Button>

          {isLastStep ? (
            <Button
              onClick={handleSubmit}
              loading={loading}
              disabled={loading}
            >
              {loading ? <Loader size="sm" /> : 'Complete Profile'}
            </Button>
          ) : (
            <Button onClick={handleNext}>
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentProfileForm;
