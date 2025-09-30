import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout components
import DashboardLayout from '../components/layout/DashboardLayout';

// General pages
import Landing from '../pages/Landing/Landing';
import Home from '../pages/General/Home';
import Jobs from '../pages/General/Jobs';
import JobsList from '../pages/General/JobsList';
import About from '../pages/General/About';
import Contact from '../pages/General/Contact';
import Services from '../pages/General/Services';
import Unauthorized from '../pages/General/Unauthorized';

// Auth pages
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import OTPVerify from '../pages/General/OTPVerify';
import PasswordSetup from '../pages/General/PasswordSetup';
import ForgotPassword from '../pages/Auth/ForgotPassword';

// User pages
import UserDashboard from '../pages/User/Dashboard';
import DashboardForm from '../pages/User/DashboardForm';
import UserJobs from '../pages/User/Jobs';
import UserApply from '../pages/User/Apply';
import UserStatus from '../pages/User/Status';
import ApplyMultiStep from '../pages/User/ApplyMultiStep';
import UserProfile from '../pages/User/Profile';
import UserProfileForm from '../pages/User/UserProfileForm';
import UserProfileSummary from '../pages/User/UserProfileSummary';

// Company pages
import CompanyDashboard from '../pages/Company/CompanyDashboard';
import JobList from '../pages/Company/JobList';
import JobForm from '../pages/Company/JobForm';
import JobApplications from '../pages/Company/JobApplications';
import RegisterCompany from '../pages/Company/RegisterCompany';
import CompanyProfile from '../pages/Company/CompanyProfile';
import CompanyProfileForm from '../pages/Company/CompanyProfileForm';
import CompanyProfileSummary from '../pages/Company/CompanyProfileSummary';
import TestComponent from '../pages/Company/TestComponent';

// Agent pages
import AgentDashboard from '../pages/Agent/AgentDashboard';
import PendingCompanies from '../pages/Agent/PendingCompanies';
import ManageApplications from '../pages/Agent/ManageApplications';
import Reports from '../pages/Agent/Reports';
import AgentOnboarding from '../pages/Agent/AgentOnboarding';
import AgentProfileForm from '../pages/Agent/AgentProfileForm';
import AgentProfileSummary from '../pages/Agent/AgentProfileSummary';

// Route components
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
import CompanyRegistrationCheck from '../components/CompanyRegistrationCheck';
import DashboardWrapper from '../components/DashboardWrapper';
import RoleBasedRedirect from '../components/RoleBasedRedirect';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/landing" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/jobs" element={<JobsList />} />
      <Route path="/jobs/:id" element={<Jobs />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/services" element={<Services />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Auth routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/otp-verify" element={<OTPVerify />} />
      <Route path="/password-setup" element={<PasswordSetup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      
      {/* Role-based redirect for authenticated users */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <RoleBasedRedirect />
        </ProtectedRoute>
      } />

      {/* User routes */}
      <Route
        path="/user/*"
        element={
          <ProtectedRoute>
            <RoleRoute roles={['user']}>
              <DashboardWrapper>
                <DashboardLayout>
                  <Routes>
                    <Route path="dashboard" element={<UserDashboard />} />
                    <Route path="dashboard/form" element={<DashboardForm />} />
                    <Route path="jobs" element={<UserJobs />} />
                    <Route path="apply" element={<UserApply />} />
                    <Route path="apply/:jobId" element={<ApplyMultiStep />} />
                    <Route path="status" element={<UserStatus />} />
                    <Route path="profile" element={<UserProfile />} />
                    <Route path="profile/edit" element={<UserProfileForm />} />
                    <Route path="profile/complete" element={<UserProfileForm />} />
                    <Route path="profile/summary" element={<UserProfileSummary />} />
                  </Routes>
                </DashboardLayout>
              </DashboardWrapper>
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      {/* Company routes */}
      <Route
        path="/company/*"
        element={
          <ProtectedRoute>
            <RoleRoute roles={['company']}>
              <Routes>
                <Route path="register" element={<RegisterCompany />} />
                <Route path="*" element={
                  <CompanyRegistrationCheck>
                    <DashboardWrapper>
                      <DashboardLayout>
                        <Routes>
                          <Route path="" element={<CompanyDashboard />} />
                          <Route path="dashboard" element={<CompanyDashboard />} />
                          <Route path="jobs" element={<JobList />} />
                          <Route path="jobs/create" element={<JobForm />} />
                          <Route path="jobs/:id/edit" element={<JobForm />} />
                          <Route path="applications" element={<JobApplications />} />
                          <Route path="profile" element={<CompanyProfile />} />
                          <Route path="profile/edit" element={<CompanyProfileForm />} />
                          <Route path="profile/complete" element={<CompanyProfileForm />} />
                          <Route path="profile/summary" element={<CompanyProfileSummary />} />
                          <Route path="users" element={<TestComponent />} />
                        </Routes>
                      </DashboardLayout>
                    </DashboardWrapper>
                  </CompanyRegistrationCheck>
                } />
              </Routes>
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      {/* Agent routes */}
      <Route
        path="/agent/*"
        element={
          <ProtectedRoute>
            <RoleRoute roles={['agent']}>
              <DashboardWrapper>
                <DashboardLayout>
                  <Routes>
                    <Route path="" element={<AgentDashboard />} />
                    <Route path="dashboard" element={<AgentDashboard />} />
                    <Route path="onboarding" element={<AgentOnboarding />} />
                    <Route path="pending" element={<PendingCompanies />} />
                    <Route path="manage" element={<ManageApplications />} />
                    <Route path="reports" element={<Reports />} />
                    <Route path="profile" element={<AgentProfileSummary />} />
                    <Route path="profile/edit" element={<AgentProfileForm />} />
                    <Route path="profile/complete" element={<AgentProfileForm />} />
                    <Route path="profile/summary" element={<AgentProfileSummary />} />
                  </Routes>
                </DashboardLayout>
              </DashboardWrapper>
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
