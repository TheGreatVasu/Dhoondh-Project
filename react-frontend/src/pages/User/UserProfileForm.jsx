import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormSteps } from '../../hooks/useFormSteps';
import Stepper from '../../components/ui/Stepper';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import brandLogo from '../../assets/dhoondh2-logo.png';

const UserProfileForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const steps = [
    { title: 'Personal Info', description: 'Basic information and contact details' },
    { title: 'Professional Summary', description: 'Career objective and skills' },
    { title: 'Education', description: 'Educational background and certifications' },
    { title: 'Work Experience', description: 'Employment history and achievements' },
    { title: 'Documents & Portfolio', description: 'Resume and work samples' },
    { title: 'Preferences', description: 'Job preferences and settings' },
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
      // TODO: Implement API call to save profile
      console.log('Saving user profile:', formData);
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/user/profile');
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const addEducationEntry = () => {
    const newEducation = {
      id: Date.now(),
      institution: '',
      degree: '',
      field: '',
      year: '',
      gpa: '',
      achievements: ''
    };
    updateFormData({
      education: [...(formData.education || []), newEducation]
    });
  };

  const addExperienceEntry = () => {
    const newExperience = {
      id: Date.now(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      location: '',
      responsibilities: '',
      achievements: '',
      salary: ''
    };
    updateFormData({
      experience: [...(formData.experience || []), newExperience]
    });
  };

  const removeEducationEntry = (id) => {
    updateFormData({
      education: formData.education?.filter(edu => edu.id !== id) || []
    });
  };

  const removeExperienceEntry = (id) => {
    updateFormData({
      experience: formData.experience?.filter(exp => exp.id !== id) || []
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Personal Information
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Personal Information</h3>
            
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
                label="First Name"
                name="firstName"
                value={formData.firstName || ''}
                onChange={(e) => updateFormData({ firstName: e.target.value })}
                required
              />
              <Input
                label="Last Name"
                name="lastName"
                value={formData.lastName || ''}
                onChange={(e) => updateFormData({ lastName: e.target.value })}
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
              <Input
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                value={formData.dateOfBirth || ''}
                onChange={(e) => updateFormData({ dateOfBirth: e.target.value })}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select
                  name="gender"
                  value={formData.gender || ''}
                  onChange={(e) => updateFormData({ gender: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Current Address</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Address Line 1"
                  name="currentAddress1"
                  value={formData.currentAddress1 || ''}
                  onChange={(e) => updateFormData({ currentAddress1: e.target.value })}
                />
                <Input
                  label="Address Line 2"
                  name="currentAddress2"
                  value={formData.currentAddress2 || ''}
                  onChange={(e) => updateFormData({ currentAddress2: e.target.value })}
                />
                <Input
                  label="City"
                  name="currentCity"
                  value={formData.currentCity || ''}
                  onChange={(e) => updateFormData({ currentCity: e.target.value })}
                />
                <Input
                  label="State"
                  name="currentState"
                  value={formData.currentState || ''}
                  onChange={(e) => updateFormData({ currentState: e.target.value })}
                />
                <Input
                  label="PIN Code"
                  name="currentPincode"
                  value={formData.currentPincode || ''}
                  onChange={(e) => updateFormData({ currentPincode: e.target.value })}
                />
                <Input
                  label="Country"
                  name="currentCountry"
                  value={formData.currentCountry || ''}
                  onChange={(e) => updateFormData({ currentCountry: e.target.value })}
                />
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Emergency Contact</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Emergency Contact Name"
                  name="emergencyContactName"
                  value={formData.emergencyContactName || ''}
                  onChange={(e) => updateFormData({ emergencyContactName: e.target.value })}
                />
                <Input
                  label="Emergency Contact Phone"
                  name="emergencyContactPhone"
                  value={formData.emergencyContactPhone || ''}
                  onChange={(e) => updateFormData({ emergencyContactPhone: e.target.value })}
                />
                <Input
                  label="Relationship"
                  name="emergencyContactRelation"
                  value={formData.emergencyContactRelation || ''}
                  onChange={(e) => updateFormData({ emergencyContactRelation: e.target.value })}
                />
              </div>
            </div>
          </div>
        );

      case 1: // Professional Summary
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Professional Summary</h3>
            
            <Input
              label="Professional Headline"
              name="professionalHeadline"
              value={formData.professionalHeadline || ''}
              onChange={(e) => updateFormData({ professionalHeadline: e.target.value })}
              placeholder="e.g. Senior React Developer with 5+ years experience"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Career Objective/Summary</label>
              <textarea
                name="careerObjective"
                rows={4}
                value={formData.careerObjective || ''}
                onChange={(e) => updateFormData({ careerObjective: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Tell us about your career goals and what you bring to the table..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Key Skills (comma separated)</label>
              <Input
                name="keySkills"
                value={formData.keySkills || ''}
                onChange={(e) => updateFormData({ keySkills: e.target.value })}
                placeholder="React, Node.js, JavaScript, Python, AWS, Docker"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Languages Known</label>
              <div className="space-y-3">
                {(formData.languages || []).map((lang, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input
                      label="Language"
                      value={lang.language || ''}
                      onChange={(e) => {
                        const newLanguages = [...(formData.languages || [])];
                        newLanguages[index] = { ...lang, language: e.target.value };
                        updateFormData({ languages: newLanguages });
                      }}
                    />
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Proficiency</label>
                      <select
                        value={lang.proficiency || ''}
                        onChange={(e) => {
                          const newLanguages = [...(formData.languages || [])];
                          newLanguages[index] = { ...lang, proficiency: e.target.value };
                          updateFormData({ languages: newLanguages });
                        }}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Select Proficiency</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                        <option value="native">Native</option>
                      </select>
                    </div>
                    <div className="flex items-end">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newLanguages = (formData.languages || []).filter((_, i) => i !== index);
                          updateFormData({ languages: newLanguages });
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const newLanguages = [...(formData.languages || []), { language: '', proficiency: '' }];
                    updateFormData({ languages: newLanguages });
                  }}
                >
                  Add Language
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
              <select
                name="availability"
                value={formData.availability || ''}
                onChange={(e) => updateFormData({ availability: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select Availability</option>
                <option value="immediate">Immediate</option>
                <option value="2-weeks">2 weeks notice</option>
                <option value="1-month">1 month notice</option>
                <option value="2-months">2 months notice</option>
                <option value="3-months">3 months notice</option>
              </select>
            </div>
          </div>
        );

      case 2: // Education
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Education Details</h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addEducationEntry}
              >
                Add Education
              </Button>
            </div>

            <div className="space-y-6">
              {(formData.education || []).map((edu, index) => (
                <div key={edu.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-md font-medium text-gray-900">Education Entry {index + 1}</h4>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeEducationEntry(edu.id)}
                    >
                      Remove
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Institution Name"
                      value={edu.institution || ''}
                      onChange={(e) => {
                        const newEducation = [...(formData.education || [])];
                        newEducation[index] = { ...edu, institution: e.target.value };
                        updateFormData({ education: newEducation });
                      }}
                    />
                    <Input
                      label="Degree/Qualification"
                      value={edu.degree || ''}
                      onChange={(e) => {
                        const newEducation = [...(formData.education || [])];
                        newEducation[index] = { ...edu, degree: e.target.value };
                        updateFormData({ education: newEducation });
                      }}
                    />
                    <Input
                      label="Field of Study"
                      value={edu.field || ''}
                      onChange={(e) => {
                        const newEducation = [...(formData.education || [])];
                        newEducation[index] = { ...edu, field: e.target.value };
                        updateFormData({ education: newEducation });
                      }}
                    />
                    <Input
                      label="Year of Passing"
                      type="number"
                      value={edu.year || ''}
                      onChange={(e) => {
                        const newEducation = [...(formData.education || [])];
                        newEducation[index] = { ...edu, year: e.target.value };
                        updateFormData({ education: newEducation });
                      }}
                    />
                    <Input
                      label="GPA/Percentage"
                      value={edu.gpa || ''}
                      onChange={(e) => {
                        const newEducation = [...(formData.education || [])];
                        newEducation[index] = { ...edu, gpa: e.target.value };
                        updateFormData({ education: newEducation });
                      }}
                    />
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Achievements/Projects</label>
                    <textarea
                      rows={3}
                      value={edu.achievements || ''}
                      onChange={(e) => {
                        const newEducation = [...(formData.education || [])];
                        newEducation[index] = { ...edu, achievements: e.target.value };
                        updateFormData({ education: newEducation });
                      }}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Academic achievements, projects, honors..."
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Certifications & Courses</h4>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Certifications (comma separated)</label>
                <Input
                  name="certifications"
                  value={formData.certifications || ''}
                  onChange={(e) => updateFormData({ certifications: e.target.value })}
                  placeholder="AWS Certified Developer, Google Analytics Certified, etc."
                />
              </div>
            </div>
          </div>
        );

      case 3: // Work Experience
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Work Experience</h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addExperienceEntry}
              >
                Add Experience
              </Button>
            </div>

            <div className="space-y-6">
              {(formData.experience || []).map((exp, index) => (
                <div key={exp.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-md font-medium text-gray-900">Experience Entry {index + 1}</h4>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeExperienceEntry(exp.id)}
                    >
                      Remove
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Company Name"
                      value={exp.company || ''}
                      onChange={(e) => {
                        const newExperience = [...(formData.experience || [])];
                        newExperience[index] = { ...exp, company: e.target.value };
                        updateFormData({ experience: newExperience });
                      }}
                    />
                    <Input
                      label="Position/Job Title"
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
                    <Input
                      label="Location"
                      value={exp.location || ''}
                      onChange={(e) => {
                        const newExperience = [...(formData.experience || [])];
                        newExperience[index] = { ...exp, location: e.target.value };
                        updateFormData({ experience: newExperience });
                      }}
                    />
                    <Input
                      label="Salary (Optional)"
                      value={exp.salary || ''}
                      onChange={(e) => {
                        const newExperience = [...(formData.experience || [])];
                        newExperience[index] = { ...exp, salary: e.target.value };
                        updateFormData({ experience: newExperience });
                      }}
                    />
                  </div>
                  
                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Job Responsibilities</label>
                      <textarea
                        rows={3}
                        value={exp.responsibilities || ''}
                        onChange={(e) => {
                          const newExperience = [...(formData.experience || [])];
                          newExperience[index] = { ...exp, responsibilities: e.target.value };
                          updateFormData({ experience: newExperience });
                        }}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Describe your key responsibilities..."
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Expected Salary (LPA)"
                name="expectedSalary"
                type="number"
                value={formData.expectedSalary || ''}
                onChange={(e) => updateFormData({ expectedSalary: e.target.value })}
                placeholder="e.g. 8"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notice Period</label>
                <select
                  name="noticePeriod"
                  value={formData.noticePeriod || ''}
                  onChange={(e) => updateFormData({ noticePeriod: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Notice Period</option>
                  <option value="immediate">Immediate</option>
                  <option value="15-days">15 days</option>
                  <option value="1-month">1 month</option>
                  <option value="2-months">2 months</option>
                  <option value="3-months">3 months</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 4: // Documents & Portfolio
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Documents & Portfolio</h3>
            
            <div className="space-y-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="mt-4">
                  <label htmlFor="resume-upload" className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-gray-900">
                      Upload Resume
                    </span>
                    <span className="mt-1 block text-sm text-gray-500">
                      PDF, DOC, DOCX up to 10MB
                    </span>
                  </label>
                  <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="sr-only"
                    onChange={(e) => updateFormData({ resume: e.target.files[0] })}
                  />
                </div>
                {formData.resume && (
                  <p className="mt-2 text-sm text-green-600">✓ {formData.resume.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter Template</label>
                <textarea
                  name="coverLetter"
                  rows={6}
                  value={formData.coverLetter || ''}
                  onChange={(e) => updateFormData({ coverLetter: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Write a general cover letter template that you can customize for different applications..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="GitHub Profile"
                  name="githubUrl"
                  type="url"
                  value={formData.githubUrl || ''}
                  onChange={(e) => updateFormData({ githubUrl: e.target.value })}
                  placeholder="https://github.com/yourusername"
                />
                <Input
                  label="LinkedIn Profile"
                  name="linkedinUrl"
                  type="url"
                  value={formData.linkedinUrl || ''}
                  onChange={(e) => updateFormData({ linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/yourusername"
                />
                <Input
                  label="Portfolio Website"
                  name="portfolioUrl"
                  type="url"
                  value={formData.portfolioUrl || ''}
                  onChange={(e) => updateFormData({ portfolioUrl: e.target.value })}
                  placeholder="https://yourportfolio.com"
                />
                <Input
                  label="Behance/Dribbble"
                  name="designPortfolioUrl"
                  type="url"
                  value={formData.designPortfolioUrl || ''}
                  onChange={(e) => updateFormData({ designPortfolioUrl: e.target.value })}
                  placeholder="https://behance.net/yourusername"
                />
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="mt-4">
                  <label htmlFor="work-samples" className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-gray-900">
                      Upload Work Samples
                    </span>
                    <span className="mt-1 block text-sm text-gray-500">
                      PDF, images, or documents up to 20MB total
                    </span>
                  </label>
                  <input
                    id="work-samples"
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    className="sr-only"
                    onChange={(e) => updateFormData({ workSamples: Array.from(e.target.files) })}
                  />
                </div>
                {formData.workSamples && formData.workSamples.length > 0 && (
                  <div className="mt-2">
                    {formData.workSamples.map((file, index) => (
                      <p key={index} className="text-sm text-green-600">✓ {file.name}</p>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                  <path d="M15 10l4-4 4 4m5.414-4l4 4-4 4M9 12h20m-20 4h20m-20 4h20" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="mt-4">
                  <label htmlFor="video-intro" className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-gray-900">
                      Video Introduction (Optional)
                    </span>
                    <span className="mt-1 block text-sm text-gray-500">
                      MP4, MOV up to 50MB
                    </span>
                  </label>
                  <input
                    id="video-intro"
                    type="file"
                    accept="video/*"
                    className="sr-only"
                    onChange={(e) => updateFormData({ videoIntro: e.target.files[0] })}
                  />
                </div>
                {formData.videoIntro && (
                  <p className="mt-2 text-sm text-green-600">✓ {formData.videoIntro.name}</p>
                )}
              </div>
            </div>
          </div>
        );

      case 5: // Preferences
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Job Preferences & Settings</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Job Type</label>
                <div className="space-y-2">
                  {['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'].map((type) => (
                    <label key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={(formData.preferredJobTypes || []).includes(type)}
                        onChange={(e) => {
                          const currentTypes = formData.preferredJobTypes || [];
                          const newTypes = e.target.checked
                            ? [...currentTypes, type]
                            : currentTypes.filter(t => t !== type);
                          updateFormData({ preferredJobTypes: newTypes });
                        }}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-900">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Work Mode Preference</label>
                <div className="space-y-2">
                  {['Remote', 'Hybrid', 'On-site'].map((mode) => (
                    <label key={mode} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={(formData.preferredWorkModes || []).includes(mode)}
                        onChange={(e) => {
                          const currentModes = formData.preferredWorkModes || [];
                          const newModes = e.target.checked
                            ? [...currentModes, mode]
                            : currentModes.filter(m => m !== mode);
                          updateFormData({ preferredWorkModes: newModes });
                        }}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-900">{mode}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Preferred Locations (comma separated)"
                name="preferredLocations"
                value={formData.preferredLocations || ''}
                onChange={(e) => updateFormData({ preferredLocations: e.target.value })}
                placeholder="Mumbai, Bangalore, Remote"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Industry Preferences</label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {['Technology', 'Finance', 'Healthcare', 'Education', 'Manufacturing', 'Retail', 'Consulting', 'Other'].map((industry) => (
                    <label key={industry} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={(formData.preferredIndustries || []).includes(industry)}
                        onChange={(e) => {
                          const currentIndustries = formData.preferredIndustries || [];
                          const newIndustries = e.target.checked
                            ? [...currentIndustries, industry]
                            : currentIndustries.filter(i => i !== industry);
                          updateFormData({ preferredIndustries: newIndustries });
                        }}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-900">{industry}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Minimum Expected Salary (LPA)"
                name="minExpectedSalary"
                type="number"
                value={formData.minExpectedSalary || ''}
                onChange={(e) => updateFormData({ minExpectedSalary: e.target.value })}
                placeholder="e.g. 6"
              />
              <Input
                label="Maximum Expected Salary (LPA)"
                name="maxExpectedSalary"
                type="number"
                value={formData.maxExpectedSalary || ''}
                onChange={(e) => updateFormData({ maxExpectedSalary: e.target.value })}
                placeholder="e.g. 12"
              />
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Notification Preferences</h4>
              <div className="space-y-3">
                {[
                  { key: 'emailNotifications', label: 'Email notifications for new job matches' },
                  { key: 'smsNotifications', label: 'SMS notifications for urgent updates' },
                  { key: 'applicationUpdates', label: 'Application status updates' },
                  { key: 'jobRecommendations', label: 'Weekly job recommendations' },
                  { key: 'companyUpdates', label: 'Company profile updates' }
                ].map((pref) => (
                  <label key={pref.key} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData[pref.key] || false}
                      onChange={(e) => updateFormData({ [pref.key]: e.target.checked })}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">{pref.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Privacy Settings</h4>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.profileVisibility || false}
                    onChange={(e) => updateFormData({ profileVisibility: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Make profile visible to recruiters</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.contactInfoVisible || false}
                    onChange={(e) => updateFormData({ contactInfoVisible: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Allow recruiters to contact me directly</span>
                </label>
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Complete Your Profile</h1>
        <p className="text-gray-600 text-center">Help us understand your background and preferences to find the best job matches</p>
      </div>

      <div className="mb-8">
        <Stepper
          steps={steps}
          currentStep={currentStep}
          onStepClick={(step) => {
            // Allow navigation to completed steps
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

export default UserProfileForm;
