import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user) {
    // User not logged in, redirect to login page
    return <Navigate to="/login" />;
  }

  if (user.role !== role) {
    // User does not have the required role, redirect to home or an unauthorized page
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;