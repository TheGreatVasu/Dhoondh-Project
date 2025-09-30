import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormSteps } from '../../hooks/useFormSteps';
import Stepper from '../../components/ui/Stepper';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import agentService from '../../services/agent.service';

const AgentOnboarding = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const steps = [
    { title: 'Profile', description: 'Personal and contact details' },
    { title: 'Experience', description: 'Work background' },
    { title: 'Sourcing', description: 'Industries and roles' },
    { title: 'Compliance', description: 'Documents and verification' },
    { title: 'Review & Submit', description: 'Confirm details' },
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

  const validateStep = () => {
    switch (currentStep) {
      case 0:
        return (
          (formData.fullName || '').trim().length >= 2 &&
          /\S+@\S+\.\S+/.test(formData.email || '') &&
          (formData.phone || '').trim().length >= 7
        );
      case 1:
        return Boolean((formData.yearsExperience || 0) >= 0 && (formData.currentCompany || '').length >= 0);
      case 2:
        return Boolean((formData.targetIndustries || '').length > 0 && (formData.rolesSpecialized || '').length > 0);
      case 3:
        return Boolean(formData.govtIdFront && formData.govtIdBack);
      case 4:
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (currentStep < steps.length - 1) nextStep();
  };

  const handlePrev = () => {
    if (currentStep > 0) prevStep();
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Tentative payload
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        yearsExperience: formData.yearsExperience ? Number(formData.yearsExperience) : 0,
        currentCompany: formData.currentCompany,
        linkedin: formData.linkedin,
        targetIndustries: formData.targetIndustries,
        rolesSpecialized: formData.rolesSpecialized,
        avgPositionsPerMonth: formData.avgPositionsPerMonth ? Number(formData.avgPositionsPerMonth) : undefined,
        preferredLocations: formData.preferredLocations,
      };
      // Fallback: use a generic endpoint if specific onboarding API not present
      if (agentService.createOrUpdateProfile) {
        await agentService.createOrUpdateProfile(payload);
      }
      navigate('/agent/dashboard');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Profile</h3>
            <Input
              label="Full Name"
              name="fullName"
              value={formData.fullName || ''}
              onChange={(e) => updateFormData({ fullName: e.target.value })}
              required
              placeholder="Your full name"
            />
            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email || ''}
              onChange={(e) => updateFormData({ email: e.target.value })}
              required
              placeholder="you@example.com"
            />
            <Input
              label="Phone"
              name="phone"
              value={formData.phone || ''}
              onChange={(e) => updateFormData({ phone: e.target.value })}
              required
              placeholder="+91 90000 00000"
            />
            <Input
              label="City"
              name="city"
              value={formData.city || ''}
              onChange={(e) => updateFormData({ city: e.target.value })}
              placeholder="Your city"
            />
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Experience</h3>
            <Input
              label="Years of Experience"
              type="number"
              name="yearsExperience"
              value={formData.yearsExperience || ''}
              onChange={(e) => updateFormData({ yearsExperience: e.target.value })}
              placeholder="e.g. 3"
            />
            <Input
              label="Current/Last Company"
              name="currentCompany"
              value={formData.currentCompany || ''}
              onChange={(e) => updateFormData({ currentCompany: e.target.value })}
              placeholder="Company name"
            />
            <Input
              label="LinkedIn URL"
              type="url"
              name="linkedin"
              value={formData.linkedin || ''}
              onChange={(e) => updateFormData({ linkedin: e.target.value })}
              placeholder="https://linkedin.com/in/..."
            />
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Sourcing Preferences</h3>
            <Input
              label="Industries"
              name="targetIndustries"
              value={formData.targetIndustries || ''}
              onChange={(e) => updateFormData({ targetIndustries: e.target.value })}
              required
              placeholder="e.g. Technology, Finance"
            />
            <Input
              label="Roles Specialized In"
              name="rolesSpecialized"
              value={formData.rolesSpecialized || ''}
              onChange={(e) => updateFormData({ rolesSpecialized: e.target.value })}
              required
              placeholder="e.g. Frontend, Data, DevOps"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Avg. Positions per Month"
                type="number"
                name="avgPositionsPerMonth"
                value={formData.avgPositionsPerMonth || ''}
                onChange={(e) => updateFormData({ avgPositionsPerMonth: e.target.value })}
                placeholder="e.g. 10"
              />
              <Input
                label="Preferred Locations"
                name="preferredLocations"
                value={formData.preferredLocations || ''}
                onChange={(e) => updateFormData({ preferredLocations: e.target.value })}
                placeholder="e.g. Remote, Bangalore"
              />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Compliance</h3>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <div className="mt-1 text-sm text-gray-900 font-medium">Government ID (Front)</div>
                <input
                  id="govt-id-front"
                  name="govtIdFront"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => updateFormData({ govtIdFront: e.target.files[0] })}
                />
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <div className="mt-1 text-sm text-gray-900 font-medium">Government ID (Back)</div>
                <input
                  id="govt-id-back"
                  name="govtIdBack"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => updateFormData({ govtIdBack: e.target.files[0] })}
                />
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Review</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Profile</h4>
              <p><strong>Name:</strong> {formData.fullName}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
              <p><strong>City:</strong> {formData.city || '—'}</p>

              <h4 className="font-medium mb-2 mt-4">Experience</h4>
              <p><strong>Years:</strong> {formData.yearsExperience || '—'}</p>
              <p><strong>Company:</strong> {formData.currentCompany || '—'}</p>
              <p><strong>LinkedIn:</strong> {formData.linkedin || '—'}</p>

              <h4 className="font-medium mb-2 mt-4">Sourcing</h4>
              <p><strong>Industries:</strong> {formData.targetIndustries}</p>
              <p><strong>Roles:</strong> {formData.rolesSpecialized}</p>
              <p><strong>Avg. Positions/Month:</strong> {formData.avgPositionsPerMonth || '—'}</p>
              <p><strong>Locations:</strong> {formData.preferredLocations || '—'}</p>

              <h4 className="font-medium mb-2 mt-4">Compliance</h4>
              <p><strong>ID Front:</strong> {formData.govtIdFront?.name || 'Not uploaded'}</p>
              <p><strong>ID Back:</strong> {formData.govtIdBack?.name || 'Not uploaded'}</p>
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Agent Onboarding</h1>
        <p className="text-gray-600">Complete these steps to set up your agent profile</p>
      </div>

      <div className="mb-8">
        <Stepper steps={steps} currentStep={currentStep} />
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        {renderStepContent()}

        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={handlePrev} disabled={isFirstStep}>
            Previous
          </Button>
          {isLastStep ? (
            <Button onClick={handleSubmit} loading={loading} disabled={loading}>
              {loading ? <Loader size="sm" /> : 'Submit'}
            </Button>
          ) : (
            <Button onClick={handleNext}>Next</Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentOnboarding;


