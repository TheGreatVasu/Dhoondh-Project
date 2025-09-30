// Profile completion utilities

export const getProfileCompletionStatus = (user) => {
  if (!user) return { completed: false, percentage: 0, missingFields: [] };

  const missingFields = [];
  let completedFields = 0;
  const totalFields = 10; // Adjust based on your requirements

  // Check basic profile fields
  if (!user.firstName) missingFields.push('firstName');
  else completedFields++;

  if (!user.lastName) missingFields.push('lastName');
  else completedFields++;

  if (!user.email) missingFields.push('email');
  else completedFields++;

  if (!user.phone) missingFields.push('phone');
  else completedFields++;

  // Check role-specific fields
  if (user.role === 'user') {
    if (!user.resume) missingFields.push('resume');
    else completedFields++;

    if (!user.skills || user.skills.length === 0) missingFields.push('skills');
    else completedFields++;

    if (!user.experience) missingFields.push('experience');
    else completedFields++;

    if (!user.education) missingFields.push('education');
    else completedFields++;

    if (!user.preferences) missingFields.push('preferences');
    else completedFields++;

    if (!user.professionalSummary) missingFields.push('professionalSummary');
    else completedFields++;
  } else if (user.role === 'company') {
    if (!user.companyName) missingFields.push('companyName');
    else completedFields++;

    if (!user.industry) missingFields.push('industry');
    else completedFields++;

    if (!user.companySize) missingFields.push('companySize');
    else completedFields++;

    if (!user.description) missingFields.push('description');
    else completedFields++;

    if (!user.location) missingFields.push('location');
    else completedFields++;

    if (!user.website) missingFields.push('website');
    else completedFields++;

    if (!user.legalDocuments) missingFields.push('legalDocuments');
    else completedFields++;

    if (!user.teamMembers) missingFields.push('teamMembers');
    else completedFields++;

    if (!user.culture) missingFields.push('culture');
    else completedFields++;

    if (!user.verificationStatus) missingFields.push('verificationStatus');
    else completedFields++;
  } else if (user.role === 'agent') {
    if (!user.agencyName) missingFields.push('agencyName');
    else completedFields++;

    if (!user.experience) missingFields.push('experience');
    else completedFields++;

    if (!user.specializations) missingFields.push('specializations');
    else completedFields++;

    if (!user.credentials) missingFields.push('credentials');
    else completedFields++;

    if (!user.services) missingFields.push('services');
    else completedFields++;

    if (!user.portfolio) missingFields.push('portfolio');
    else completedFields++;

    if (!user.references) missingFields.push('references');
    else completedFields++;

    if (!user.verificationStatus) missingFields.push('verificationStatus');
    else completedFields++;

    if (!user.feeStructure) missingFields.push('feeStructure');
    else completedFields++;

    if (!user.availability) missingFields.push('availability');
    else completedFields++;
  }

  const percentage = Math.round((completedFields / totalFields) * 100);
  const completed = percentage >= 80; // Consider profile complete if 80% or more fields are filled

  return {
    completed,
    percentage,
    missingFields,
    completedFields,
    totalFields
  };
};

export const shouldShowProfileCompletionModal = (user) => {
  if (!user) return false;
  
  // Check if profile completion was already marked as done
  const profileCompletedKey = `profileCompleted_${user.role}_${user.id}`;
  const profileCompleted = localStorage.getItem(profileCompletedKey);
  
  if (profileCompleted) {
    return false;
  }
  
  // For new users (agents, companies, users), show the modal if they haven't completed it
  // This ensures the modal shows for any user who logs in for the first time
  if (user.role === 'agent' || user.role === 'company' || user.role === 'user') {
    return true;
  }
  
  // Fallback: check if they have basic info but no profile completion
  const hasBasicInfo = user.firstName && user.lastName && user.email;
  return hasBasicInfo && !profileCompleted;
};

export const markProfileAsCompleted = (user) => {
  if (user) {
    localStorage.setItem(`profileCompleted_${user.role}_${user.id}`, 'true');
  }
};
