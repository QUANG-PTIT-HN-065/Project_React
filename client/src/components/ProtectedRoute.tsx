import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/hook';
import type { ProtectedRouteProps } from '../interface/interface';

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAppSelector(state => state.auth);
  if (isAuthenticated) {
    return <>{children}</>;
  }

  return <Navigate to="/" replace />;
};

export default ProtectedRoute;
