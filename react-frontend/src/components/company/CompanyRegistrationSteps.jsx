import React from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';

// Step 1: Company Basic Information
export const CompanyBasicInfo = ({ formData, updateFormData, errors, onNext }) => {
  const validateStep = () => {
    const newErrors = {};
    
    if (!formData.companyName?.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    if (!formData.website?.trim()) {
      newErrors.website = 'Website is required';
    } else if (!/^https?:\/\/.+/.test(formData.website)) {
      newErrors.website = 'Please enter a valid website URL';
    }
    if (!formData.description?.trim()) {
      newErrors.description = 'Company description is required';
    }
    
    return { isValid: Object.keys(newErrors).length === 0, errors: newErrors };
  };

  const handleNext = () => {
    const validation = validateStep();
    if (validation.isValid) {
      onNext(validation.errors);
    } else {
      onNext(validation.errors);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Company Information</h3>
        <p className="text-gray-600">Tell us about your company</p>
      </div>

      <div className="space-y-6">
        <Input
          label="Company Name"
          name="companyName"
          value={formData.companyName || ''}
          onChange={(e) => updateFormData({ companyName: e.target.value })}
          placeholder="Enter your company name"
          error={errors.companyName}
          required
        />

        <Input
          label="Company Website"
          name="website"
          type="url"
          value={formData.website || ''}
          onChange={(e) => updateFormData({ website: e.target.value })}
          placeholder="https://www.company.com"
          error={errors.website}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company Description <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            value={formData.description || ''}
            onChange={(e) => updateFormData({ description: e.target.value })}
            placeholder="Brief description of your company, what you do, and your mission"
            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.description ? 'border-red-300' : 'border-gray-300'
            }`}
            rows={4}
            required
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
        </div>

        <div className="flex justify-end">
          <Button onClick={handleNext} className="px-8">
            Next Step
          </Button>
        </div>
      </div>
    </div>
  );
};

// Step 2: Contact Information
export const ContactInformation = ({ formData, updateFormData, errors, onNext, onPrev }) => {
  const validateStep = () => {
    const newErrors = {};
    
    if (!formData.contactName?.trim()) {
      newErrors.contactName = 'Contact name is required';
    }
    if (!formData.contactEmail?.trim()) {
      newErrors.contactEmail = 'Contact email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email address';
    }
    if (!formData.contactPhone?.trim()) {
      newErrors.contactPhone = 'Contact phone is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.contactPhone.replace(/\s/g, ''))) {
      newErrors.contactPhone = 'Please enter a valid phone number';
    }
    if (!formData.address?.trim()) {
      newErrors.address = 'Address is required';
    }
    
    return { isValid: Object.keys(newErrors).length === 0, errors: newErrors };
  };

  const handleNext = () => {
    const validation = validateStep();
    onNext(validation.errors);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Contact Information</h3>
        <p className="text-gray-600">How can we reach you?</p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Contact Person Name"
            name="contactName"
            value={formData.contactName || ''}
            onChange={(e) => updateFormData({ contactName: e.target.value })}
            placeholder="Full name"
            error={errors.contactName}
            required
          />

          <Input
            label="Contact Email"
            name="contactEmail"
            type="email"
            value={formData.contactEmail || ''}
            onChange={(e) => updateFormData({ contactEmail: e.target.value })}
            placeholder="contact@company.com"
            error={errors.contactEmail}
            required
          />
        </div>

        <Input
          label="Contact Phone"
          name="contactPhone"
          value={formData.contactPhone || ''}
          onChange={(e) => updateFormData({ contactPhone: e.target.value })}
          placeholder="+91 98765 43210"
          error={errors.contactPhone}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company Address <span className="text-red-500">*</span>
          </label>
          <textarea
            name="address"
            value={formData.address || ''}
            onChange={(e) => updateFormData({ address: e.target.value })}
            placeholder="Complete company address"
            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.address ? 'border-red-300' : 'border-gray-300'
            }`}
            rows={3}
            required
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-600">{errors.address}</p>
          )}
        </div>

        <div className="flex justify-between">
          <Button variant="outline" onClick={onPrev}>
            Previous
          </Button>
          <Button onClick={handleNext} className="px-8">
            Next Step
          </Button>
        </div>
      </div>
    </div>
  );
};

// Step 3: Business Details
export const BusinessDetails = ({ formData, updateFormData, errors, onNext, onPrev }) => {
  const validateStep = () => {
    const newErrors = {};
    
    if (!formData.industry) {
      newErrors.industry = 'Industry is required';
    }
    if (!formData.companySize) {
      newErrors.companySize = 'Company size is required';
    }
    if (!formData.businessType) {
      newErrors.businessType = 'Business type is required';
    }
    
    return { isValid: Object.keys(newErrors).length === 0, errors: newErrors };
  };

  const handleNext = () => {
    const validation = validateStep();
    onNext(validation.errors);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Business Details</h3>
        <p className="text-gray-600">Tell us about your business</p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Industry <span className="text-red-500">*</span>
            </label>
            <select
              name="industry"
              value={formData.industry || ''}
              onChange={(e) => updateFormData({ industry: e.target.value })}
              className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.industry ? 'border-red-300' : 'border-gray-300'
              }`}
              required
            >
              <option value="">Select industry</option>
              <option value="technology">Technology</option>
              <option value="finance">Finance & Banking</option>
              <option value="healthcare">Healthcare</option>
              <option value="education">Education</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="retail">Retail & E-commerce</option>
              <option value="consulting">Consulting</option>
              <option value="real-estate">Real Estate</option>
              <option value="hospitality">Hospitality & Tourism</option>
              <option value="other">Other</option>
            </select>
            {errors.industry && (
              <p className="mt-1 text-sm text-red-600">{errors.industry}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Size <span className="text-red-500">*</span>
            </label>
            <select
              name="companySize"
              value={formData.companySize || ''}
              onChange={(e) => updateFormData({ companySize: e.target.value })}
              className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.companySize ? 'border-red-300' : 'border-gray-300'
              }`}
              required
            >
              <option value="">Select company size</option>
              <option value="1-10">1-10 employees</option>
              <option value="11-50">11-50 employees</option>
              <option value="51-200">51-200 employees</option>
              <option value="201-500">201-500 employees</option>
              <option value="501-1000">501-1000 employees</option>
              <option value="1000+">1000+ employees</option>
            </select>
            {errors.companySize && (
              <p className="mt-1 text-sm text-red-600">{errors.companySize}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Type <span className="text-red-500">*</span>
          </label>
          <select
            name="businessType"
            value={formData.businessType || ''}
            onChange={(e) => updateFormData({ businessType: e.target.value })}
            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.businessType ? 'border-red-300' : 'border-gray-300'
            }`}
            required
          >
            <option value="">Select business type</option>
            <option value="private-limited">Private Limited Company</option>
            <option value="public-limited">Public Limited Company</option>
            <option value="llp">Limited Liability Partnership (LLP)</option>
            <option value="partnership">Partnership</option>
            <option value="sole-proprietorship">Sole Proprietorship</option>
            <option value="ngo">NGO/Trust</option>
            <option value="startup">Startup</option>
          </select>
          {errors.businessType && (
            <p className="mt-1 text-sm text-red-600">{errors.businessType}</p>
          )}
        </div>

        <Input
          label="Founded Year"
          name="foundedYear"
          type="number"
          value={formData.foundedYear || ''}
          onChange={(e) => updateFormData({ foundedYear: e.target.value })}
          placeholder="2020"
          min="1900"
          max={new Date().getFullYear()}
        />

        <div className="flex justify-between">
          <Button variant="outline" onClick={onPrev}>
            Previous
          </Button>
          <Button onClick={handleNext} className="px-8">
            Next Step
          </Button>
        </div>
      </div>
    </div>
  );
};

// Step 4: Legal Documents
export const LegalDocuments = ({ formData, updateFormData, errors, onNext, onPrev }) => {
  const validateStep = () => {
    const newErrors = {};
    
    if (!formData.registrationType) {
      newErrors.registrationType = 'Registration type is required';
    }
    
    // Validate based on selected registration type
    if (formData.registrationType === 'gstin') {
      if (!formData.gstNumber?.trim()) {
        newErrors.gstNumber = 'GST number is required';
      } else if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(formData.gstNumber)) {
        newErrors.gstNumber = 'Please enter a valid GST number';
      }
    } else if (formData.registrationType === 'pan') {
      if (!formData.panNumber?.trim()) {
        newErrors.panNumber = 'PAN number is required';
      } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)) {
        newErrors.panNumber = 'Please enter a valid PAN number';
      }
    } else if (formData.registrationType === 'msme') {
      if (!formData.msmeNumber?.trim()) {
        newErrors.msmeNumber = 'MSME number is required';
      }
    }
    
    return { isValid: Object.keys(newErrors).length === 0, errors: newErrors };
  };

  const handleNext = () => {
    const validation = validateStep();
    onNext(validation.errors);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Legal Documents</h3>
        <p className="text-gray-600">Provide your company's legal information</p>
      </div>

      <div className="space-y-6">
        {/* Registration Type Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Registration Type <span className="text-red-500">*</span>
          </label>
          <select
            name="registrationType"
            value={formData.registrationType || ''}
            onChange={(e) => updateFormData({ registrationType: e.target.value })}
            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.registrationType ? 'border-red-300' : 'border-gray-300'
            }`}
            required
          >
            <option value="">Select registration type</option>
            <option value="msme">MSME</option>
            <option value="gstin">GSTIN</option>
            <option value="pan">PAN</option>
          </select>
          {errors.registrationType && (
            <p className="mt-1 text-sm text-red-600">{errors.registrationType}</p>
          )}
        </div>

        {/* Conditional fields based on registration type */}
        {formData.registrationType === 'gstin' && (
          <Input
            label="GST Number"
            name="gstNumber"
            value={formData.gstNumber || ''}
            onChange={(e) => updateFormData({ gstNumber: e.target.value.toUpperCase() })}
            placeholder="22AAAAA0000A1Z5"
            error={errors.gstNumber}
            required
          />
        )}

        {formData.registrationType === 'pan' && (
          <Input
            label="PAN Number"
            name="panNumber"
            value={formData.panNumber || ''}
            onChange={(e) => updateFormData({ panNumber: e.target.value.toUpperCase() })}
            placeholder="AAAAA0000A"
            error={errors.panNumber}
            required
          />
        )}

        {formData.registrationType === 'msme' && (
          <Input
            label="MSME Number"
            name="msmeNumber"
            value={formData.msmeNumber || ''}
            onChange={(e) => updateFormData({ msmeNumber: e.target.value })}
            placeholder="Enter MSME registration number"
            error={errors.msmeNumber}
            required
          />
        )}

        {/* Document Upload Section - Only show when registration type is selected */}
        {formData.registrationType && (
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Document Upload (Optional)</h4>
            <p className="text-sm text-blue-800 dark:text-blue-200 mb-4">
              You can upload supporting documents to speed up the verification process.
            </p>
            
            <div className="space-y-4">
              {/* Dynamic document fields based on registration type */}
              {formData.registrationType === 'gstin' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      GST Registration Certificate
                    </label>
                    <input
                      type="file"
                      name="gstCertificate"
                      onChange={(e) => updateFormData({ gstCertificate: e.target.files[0] })}
                      className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PDF, JPG, PNG files accepted</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Business License
                    </label>
                    <input
                      type="file"
                      name="businessLicense"
                      onChange={(e) => updateFormData({ businessLicense: e.target.files[0] })}
                      className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PDF, JPG, PNG files accepted</p>
                  </div>
                </>
              )}

              {formData.registrationType === 'pan' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      PAN Card Copy
                    </label>
                    <input
                      type="file"
                      name="panCard"
                      onChange={(e) => updateFormData({ panCard: e.target.files[0] })}
                      className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PDF, JPG, PNG files accepted</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Business Registration Certificate
                    </label>
                    <input
                      type="file"
                      name="businessRegistration"
                      onChange={(e) => updateFormData({ businessRegistration: e.target.files[0] })}
                      className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PDF, JPG, PNG files accepted</p>
                  </div>
                </>
              )}

              {formData.registrationType === 'msme' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      MSME Registration Certificate
                    </label>
                    <input
                      type="file"
                      name="msmeCertificate"
                      onChange={(e) => updateFormData({ msmeCertificate: e.target.files[0] })}
                      className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PDF, JPG, PNG files accepted</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Business License
                    </label>
                    <input
                      type="file"
                      name="businessLicense"
                      onChange={(e) => updateFormData({ businessLicense: e.target.files[0] })}
                      className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PDF, JPG, PNG files accepted</p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-between">
          <Button variant="outline" onClick={onPrev}>
            Previous
          </Button>
          <Button onClick={handleNext} className="px-8">
            Next Step
          </Button>
        </div>
      </div>
    </div>
  );
};

// Step 5: Review and Submit
export const ReviewAndSubmit = ({ formData, onPrev, onSubmit, isSubmitting }) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Review Your Information</h3>
        <p className="text-gray-600">Please review all details before submitting</p>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg space-y-6">
        {/* Company Information */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Company Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Company Name:</span>
              <p className="text-gray-900">{formData.companyName || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Website:</span>
              <p className="text-gray-900">{formData.website || 'Not provided'}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">Description:</span>
              <p className="text-gray-900">{formData.description || 'Not provided'}</p>
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Contact Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Contact Person:</span>
              <p className="text-gray-900">{formData.contactName || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Email:</span>
              <p className="text-gray-900">{formData.contactEmail || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Phone:</span>
              <p className="text-gray-900">{formData.contactPhone || 'Not provided'}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">Address:</span>
              <p className="text-gray-900">{formData.address || 'Not provided'}</p>
            </div>
          </div>
        </div>

        {/* Business Details */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Business Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Industry:</span>
              <p className="text-gray-900">{formData.industry || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Company Size:</span>
              <p className="text-gray-900">{formData.companySize || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Business Type:</span>
              <p className="text-gray-900">{formData.businessType || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Founded Year:</span>
              <p className="text-gray-900">{formData.foundedYear || 'Not provided'}</p>
            </div>
          </div>
        </div>

        {/* Legal Information */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Legal Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Registration Type:</span>
              <p className="text-gray-900">{formData.registrationType ? formData.registrationType.toUpperCase() : 'Not provided'}</p>
            </div>
            {formData.registrationType === 'gstin' && (
              <div>
                <span className="font-medium text-gray-700">GST Number:</span>
                <p className="text-gray-900">{formData.gstNumber || 'Not provided'}</p>
              </div>
            )}
            {formData.registrationType === 'pan' && (
              <div>
                <span className="font-medium text-gray-700">PAN Number:</span>
                <p className="text-gray-900">{formData.panNumber || 'Not provided'}</p>
              </div>
            )}
            {formData.registrationType === 'msme' && (
              <div>
                <span className="font-medium text-gray-700">MSME Number:</span>
                <p className="text-gray-900">{formData.msmeNumber || 'Not provided'}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Important Notice
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                By submitting this form, you confirm that all information provided is accurate and complete. 
                Your company registration will be reviewed by our team and you will receive approval within 24-48 hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev}>
          Previous
        </Button>
        <Button onClick={onSubmit} loading={isSubmitting} className="px-8">
          {isSubmitting ? 'Submitting...' : 'Submit Registration'}
        </Button>
      </div>
    </div>
  );
};
