import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormSteps } from '../../hooks/useFormSteps';
import Stepper from '../../components/ui/Stepper';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import brandLogo from '../../assets/dhoondh2-logo.png';

const CompanyProfileForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const steps = [
    { title: 'Basic Info', description: 'Company name, industry, and description' },
    { title: 'Legal Details', description: 'Registration and compliance information' },
    { title: 'Contact & Location', description: 'Address and contact information' },
    { title: 'Team & Culture', description: 'Company culture and team details' },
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
      // TODO: Implement API call to save company profile
      console.log('Saving company profile:', formData);
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/company/profile');
    } catch (error) {
      console.error('Error saving company profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTeamMember = () => {
    const newMember = {
      id: Date.now(),
      name: '',
      email: '',
      role: '',
      department: '',
      phone: '',
      permissions: []
    };
    updateFormData({
      teamMembers: [...(formData.teamMembers || []), newMember]
    });
  };

  const removeTeamMember = (id) => {
    updateFormData({
      teamMembers: formData.teamMembers?.filter(member => member.id !== id) || []
    });
  };

  const addBenefit = () => {
    const newBenefit = {
      id: Date.now(),
      name: '',
      description: ''
    };
    updateFormData({
      benefits: [...(formData.benefits || []), newBenefit]
    });
  };

  const removeBenefit = (id) => {
    updateFormData({
      benefits: formData.benefits?.filter(benefit => benefit.id !== id) || []
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Basic Information
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Company Basic Information</h3>
            
            {/* Company Logo */}
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                {formData.companyLogo ? (
                  <img src={URL.createObjectURL(formData.companyLogo)} alt="Company Logo" className="w-24 h-24 rounded-lg object-cover" />
                ) : (
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                )}
              </div>
              <div>
                <label htmlFor="company-logo" className="cursor-pointer">
                  <Button variant="outline" size="sm">Upload Logo</Button>
                </label>
                <input
                  id="company-logo"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => updateFormData({ companyLogo: e.target.files[0] })}
                />
                <p className="text-xs text-gray-500 mt-1">PNG, JPG, SVG up to 5MB</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Company Name"
                name="companyName"
                value={formData.companyName || ''}
                onChange={(e) => updateFormData({ companyName: e.target.value })}
                required
              />
              <Input
                label="Legal Company Name"
                name="legalCompanyName"
                value={formData.legalCompanyName || ''}
                onChange={(e) => updateFormData({ legalCompanyName: e.target.value })}
                required
              />
              <Input
                label="Company Website"
                name="website"
                type="url"
                value={formData.website || ''}
                onChange={(e) => updateFormData({ website: e.target.value })}
                placeholder="https://www.company.com"
              />
              <Input
                label="Company Email"
                name="companyEmail"
                type="email"
                value={formData.companyEmail || ''}
                onChange={(e) => updateFormData({ companyEmail: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                <select
                  name="industry"
                  value={formData.industry || ''}
                  onChange={(e) => updateFormData({ industry: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Industry</option>
                  <option value="technology">Technology</option>
                  <option value="finance">Finance & Banking</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="education">Education</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="retail">Retail & E-commerce</option>
                  <option value="consulting">Consulting</option>
                  <option value="real-estate">Real Estate</option>
                  <option value="media">Media & Entertainment</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Size</label>
                <select
                  name="companySize"
                  value={formData.companySize || ''}
                  onChange={(e) => updateFormData({ companySize: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Company Size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201-500">201-500 employees</option>
                  <option value="501-1000">501-1000 employees</option>
                  <option value="1000+">1000+ employees</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Founded Year"
                name="foundedYear"
                type="number"
                value={formData.foundedYear || ''}
                onChange={(e) => updateFormData({ foundedYear: e.target.value })}
                required
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                <select
                  name="businessType"
                  value={formData.businessType || ''}
                  onChange={(e) => updateFormData({ businessType: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Business Type</option>
                  <option value="private-limited">Private Limited</option>
                  <option value="public-limited">Public Limited</option>
                  <option value="llp">Limited Liability Partnership</option>
                  <option value="partnership">Partnership</option>
                  <option value="sole-proprietorship">Sole Proprietorship</option>
                  <option value="ngo">NGO/Trust</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Description</label>
              <textarea
                name="description"
                rows={4}
                value={formData.description || ''}
                onChange={(e) => updateFormData({ description: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Tell us about your company, what you do, and your mission..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Values</label>
              <textarea
                name="values"
                rows={3}
                value={formData.values || ''}
                onChange={(e) => updateFormData({ values: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="What are your company's core values and principles?"
              />
            </div>
          </div>
        );

      case 1: // Legal Details
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Legal & Business Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="GST Number"
                name="gstNumber"
                value={formData.gstNumber || ''}
                onChange={(e) => updateFormData({ gstNumber: e.target.value })}
                placeholder="22AAAAA0000A1Z5"
                required
              />
              <Input
                label="PAN Number"
                name="panNumber"
                value={formData.panNumber || ''}
                onChange={(e) => updateFormData({ panNumber: e.target.value })}
                placeholder="AAAAA0000A"
                required
              />
              <Input
                label="Registration Number"
                name="registrationNumber"
                value={formData.registrationNumber || ''}
                onChange={(e) => updateFormData({ registrationNumber: e.target.value })}
                placeholder="U12345AB1234PQR1"
                required
              />
              <Input
                label="CIN Number"
                name="cinNumber"
                value={formData.cinNumber || ''}
                onChange={(e) => updateFormData({ cinNumber: e.target.value })}
                placeholder="L12345AB1234PQR1234"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Trade License Number"
                name="tradeLicenseNumber"
                value={formData.tradeLicenseNumber || ''}
                onChange={(e) => updateFormData({ tradeLicenseNumber: e.target.value })}
              />
              <Input
                label="IEC Code (if applicable)"
                name="iecCode"
                value={formData.iecCode || ''}
                onChange={(e) => updateFormData({ iecCode: e.target.value })}
              />
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Legal Documents Upload</h4>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-4">
                    <label htmlFor="certificate-incorporation" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        Certificate of Incorporation
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">
                        PDF up to 10MB
                      </span>
                    </label>
                    <input
                      id="certificate-incorporation"
                      type="file"
                      accept=".pdf"
                      className="sr-only"
                      onChange={(e) => updateFormData({ certificateIncorporation: e.target.files[0] })}
                    />
                  </div>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-4">
                    <label htmlFor="gst-certificate" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        GST Certificate
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">
                        PDF up to 10MB
                      </span>
                    </label>
                    <input
                      id="gst-certificate"
                      type="file"
                      accept=".pdf"
                      className="sr-only"
                      onChange={(e) => updateFormData({ gstCertificate: e.target.files[0] })}
                    />
                  </div>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-4">
                    <label htmlFor="pan-card" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        PAN Card
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">
                        PDF or Image up to 5MB
                      </span>
                    </label>
                    <input
                      id="pan-card"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="sr-only"
                      onChange={(e) => updateFormData({ panCard: e.target.files[0] })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 2: // Contact & Location
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Contact & Location Information</h3>
            
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Registered Address</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Address Line 1"
                  name="registeredAddress1"
                  value={formData.registeredAddress1 || ''}
                  onChange={(e) => updateFormData({ registeredAddress1: e.target.value })}
                  required
                />
                <Input
                  label="Address Line 2"
                  name="registeredAddress2"
                  value={formData.registeredAddress2 || ''}
                  onChange={(e) => updateFormData({ registeredAddress2: e.target.value })}
                />
                <Input
                  label="City"
                  name="registeredCity"
                  value={formData.registeredCity || ''}
                  onChange={(e) => updateFormData({ registeredCity: e.target.value })}
                  required
                />
                <Input
                  label="State"
                  name="registeredState"
                  value={formData.registeredState || ''}
                  onChange={(e) => updateFormData({ registeredState: e.target.value })}
                  required
                />
                <Input
                  label="PIN Code"
                  name="registeredPincode"
                  value={formData.registeredPincode || ''}
                  onChange={(e) => updateFormData({ registeredPincode: e.target.value })}
                  required
                />
                <Input
                  label="Country"
                  name="registeredCountry"
                  value={formData.registeredCountry || ''}
                  onChange={(e) => updateFormData({ registeredCountry: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Office Address (if different)</h4>
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  checked={formData.sameAsRegistered || false}
                  onChange={(e) => updateFormData({ sameAsRegistered: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-900">
                  Same as registered address
                </label>
              </div>
              
              {!formData.sameAsRegistered && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Office Address Line 1"
                    name="officeAddress1"
                    value={formData.officeAddress1 || ''}
                    onChange={(e) => updateFormData({ officeAddress1: e.target.value })}
                  />
                  <Input
                    label="Office Address Line 2"
                    name="officeAddress2"
                    value={formData.officeAddress2 || ''}
                    onChange={(e) => updateFormData({ officeAddress2: e.target.value })}
                  />
                  <Input
                    label="Office City"
                    name="officeCity"
                    value={formData.officeCity || ''}
                    onChange={(e) => updateFormData({ officeCity: e.target.value })}
                  />
                  <Input
                    label="Office State"
                    name="officeState"
                    value={formData.officeState || ''}
                    onChange={(e) => updateFormData({ officeState: e.target.value })}
                  />
                  <Input
                    label="Office PIN Code"
                    name="officePincode"
                    value={formData.officePincode || ''}
                    onChange={(e) => updateFormData({ officePincode: e.target.value })}
                  />
                  <Input
                    label="Office Country"
                    name="officeCountry"
                    value={formData.officeCountry || ''}
                    onChange={(e) => updateFormData({ officeCountry: e.target.value })}
                  />
                </div>
              )}
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Contact Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Primary Contact Person"
                  name="primaryContactPerson"
                  value={formData.primaryContactPerson || ''}
                  onChange={(e) => updateFormData({ primaryContactPerson: e.target.value })}
                  required
                />
                <Input
                  label="Primary Contact Email"
                  name="primaryContactEmail"
                  type="email"
                  value={formData.primaryContactEmail || ''}
                  onChange={(e) => updateFormData({ primaryContactEmail: e.target.value })}
                  required
                />
                <Input
                  label="Primary Contact Phone"
                  name="primaryContactPhone"
                  value={formData.primaryContactPhone || ''}
                  onChange={(e) => updateFormData({ primaryContactPhone: e.target.value })}
                  required
                />
                <Input
                  label="HR Contact Email"
                  name="hrContactEmail"
                  type="email"
                  value={formData.hrContactEmail || ''}
                  onChange={(e) => updateFormData({ hrContactEmail: e.target.value })}
                />
                <Input
                  label="HR Contact Phone"
                  name="hrContactPhone"
                  value={formData.hrContactPhone || ''}
                  onChange={(e) => updateFormData({ hrContactPhone: e.target.value })}
                />
                <Input
                  label="Support Email"
                  name="supportEmail"
                  type="email"
                  value={formData.supportEmail || ''}
                  onChange={(e) => updateFormData({ supportEmail: e.target.value })}
                />
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Social Media Links</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="LinkedIn URL"
                  name="linkedinUrl"
                  type="url"
                  value={formData.linkedinUrl || ''}
                  onChange={(e) => updateFormData({ linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/company/yourcompany"
                />
                <Input
                  label="Twitter URL"
                  name="twitterUrl"
                  type="url"
                  value={formData.twitterUrl || ''}
                  onChange={(e) => updateFormData({ twitterUrl: e.target.value })}
                  placeholder="https://twitter.com/yourcompany"
                />
                <Input
                  label="Facebook URL"
                  name="facebookUrl"
                  type="url"
                  value={formData.facebookUrl || ''}
                  onChange={(e) => updateFormData({ facebookUrl: e.target.value })}
                  placeholder="https://facebook.com/yourcompany"
                />
                <Input
                  label="Instagram URL"
                  name="instagramUrl"
                  type="url"
                  value={formData.instagramUrl || ''}
                  onChange={(e) => updateFormData({ instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/yourcompany"
                />
              </div>
            </div>
          </div>
        );

      case 3: // Team & Culture
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Team & Company Culture</h3>
            
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Company Culture</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Work Environment</label>
                  <textarea
                    name="workEnvironment"
                    rows={3}
                    value={formData.workEnvironment || ''}
                    onChange={(e) => updateFormData({ workEnvironment: e.target.value })}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe your work environment, culture, and what makes your company unique..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mission Statement</label>
                  <textarea
                    name="missionStatement"
                    rows={3}
                    value={formData.missionStatement || ''}
                    onChange={(e) => updateFormData({ missionStatement: e.target.value })}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="What is your company's mission and vision?"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-md font-medium text-gray-900">Benefits & Perks</h4>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addBenefit}
                >
                  Add Benefit
                </Button>
              </div>
              
              <div className="space-y-4">
                {(formData.benefits || []).map((benefit, index) => (
                  <div key={benefit.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h5 className="text-sm font-medium text-gray-900">Benefit {index + 1}</h5>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeBenefit(benefit.id)}
                      >
                        Remove
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Benefit Name"
                        value={benefit.name || ''}
                        onChange={(e) => {
                          const newBenefits = [...(formData.benefits || [])];
                          newBenefits[index] = { ...benefit, name: e.target.value };
                          updateFormData({ benefits: newBenefits });
                        }}
                        placeholder="e.g. Health Insurance"
                      />
                      <Input
                        label="Description"
                        value={benefit.description || ''}
                        onChange={(e) => {
                          const newBenefits = [...(formData.benefits || [])];
                          newBenefits[index] = { ...benefit, description: e.target.value };
                          updateFormData({ benefits: newBenefits });
                        }}
                        placeholder="e.g. Comprehensive health coverage for employee and family"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-md font-medium text-gray-900">Team Members</h4>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addTeamMember}
                >
                  Add Team Member
                </Button>
              </div>
              
              <div className="space-y-4">
                {(formData.teamMembers || []).map((member, index) => (
                  <div key={member.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h5 className="text-sm font-medium text-gray-900">Team Member {index + 1}</h5>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeTeamMember(member.id)}
                      >
                        Remove
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Name"
                        value={member.name || ''}
                        onChange={(e) => {
                          const newMembers = [...(formData.teamMembers || [])];
                          newMembers[index] = { ...member, name: e.target.value };
                          updateFormData({ teamMembers: newMembers });
                        }}
                      />
                      <Input
                        label="Email"
                        type="email"
                        value={member.email || ''}
                        onChange={(e) => {
                          const newMembers = [...(formData.teamMembers || [])];
                          newMembers[index] = { ...member, email: e.target.value };
                          updateFormData({ teamMembers: newMembers });
                        }}
                      />
                      <Input
                        label="Role"
                        value={member.role || ''}
                        onChange={(e) => {
                          const newMembers = [...(formData.teamMembers || [])];
                          newMembers[index] = { ...member, role: e.target.value };
                          updateFormData({ teamMembers: newMembers });
                        }}
                      />
                      <Input
                        label="Department"
                        value={member.department || ''}
                        onChange={(e) => {
                          const newMembers = [...(formData.teamMembers || [])];
                          newMembers[index] = { ...member, department: e.target.value };
                          updateFormData({ teamMembers: newMembers });
                        }}
                      />
                      <Input
                        label="Phone"
                        value={member.phone || ''}
                        onChange={(e) => {
                          const newMembers = [...(formData.teamMembers || [])];
                          newMembers[index] = { ...member, phone: e.target.value };
                          updateFormData({ teamMembers: newMembers });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Company Statistics</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Input
                  label="Total Employees"
                  name="totalEmployees"
                  type="number"
                  value={formData.totalEmployees || ''}
                  onChange={(e) => updateFormData({ totalEmployees: e.target.value })}
                />
                <Input
                  label="Departments"
                  name="departments"
                  value={formData.departments || ''}
                  onChange={(e) => updateFormData({ departments: e.target.value })}
                  placeholder="Engineering, Marketing, Sales, HR"
                />
                <Input
                  label="Offices/Locations"
                  name="officeLocations"
                  value={formData.officeLocations || ''}
                  onChange={(e) => updateFormData({ officeLocations: e.target.value })}
                  placeholder="Mumbai, Bangalore, Remote"
                />
              </div>
            </div>
          </div>
        );

      case 4: // Verification & Settings
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Verification & Account Settings</h3>
            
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
                    <p>Your company profile will be reviewed and verified within 24-48 hours. You'll receive an email notification once verification is complete.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Verification Status</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Company Information</span>
                  <span className="text-sm text-yellow-600 font-medium">Pending Review</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Legal Documents</span>
                  <span className="text-sm text-yellow-600 font-medium">Pending Review</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Contact Information</span>
                  <span className="text-sm text-yellow-600 font-medium">Pending Review</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Account Settings</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-sm font-medium text-gray-900">Profile Visibility</h5>
                    <p className="text-sm text-gray-500">Make your company profile visible to job seekers</p>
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
                    <h5 className="text-sm font-medium text-gray-900">Job Posting</h5>
                    <p className="text-sm text-gray-500">Allow posting jobs on the platform</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.jobPostingEnabled || false}
                      onChange={(e) => updateFormData({ jobPostingEnabled: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-sm font-medium text-gray-900">Email Notifications</h5>
                    <p className="text-sm text-gray-500">Receive notifications about applications and updates</p>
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

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Billing Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Billing Contact Name"
                  name="billingContactName"
                  value={formData.billingContactName || ''}
                  onChange={(e) => updateFormData({ billingContactName: e.target.value })}
                />
                <Input
                  label="Billing Contact Email"
                  name="billingContactEmail"
                  type="email"
                  value={formData.billingContactEmail || ''}
                  onChange={(e) => updateFormData({ billingContactEmail: e.target.value })}
                />
                <Input
                  label="Billing Address"
                  name="billingAddress"
                  value={formData.billingAddress || ''}
                  onChange={(e) => updateFormData({ billingAddress: e.target.value })}
                />
                <Input
                  label="Tax ID"
                  name="taxId"
                  value={formData.taxId || ''}
                  onChange={(e) => updateFormData({ taxId: e.target.value })}
                />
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Complete Company Profile</h1>
        <p className="text-gray-600 text-center">Provide comprehensive information about your company to attract the best talent</p>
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

export default CompanyProfileForm;
