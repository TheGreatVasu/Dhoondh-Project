import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/ui/Loader';

const RoleRoute = ({ children, roles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader />
          <p className="mt-4 text-gray-600">Loading authentication...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const userRole = String(user?.role || '').toLowerCase();
  const allowed = roles.length === 0 ? true : roles.map((r) => String(r).toLowerCase()).includes(userRole);
  
  if (!allowed) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default RoleRoute;
