import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ redirectTo = '/login' }) => {
  const { backendToken, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div style={{ padding: 24 }}>Cargando...</div>;
  const next = encodeURIComponent(`${location.pathname}${location.search || ''}`);
  if (!backendToken) return <Navigate to={`${redirectTo}?next=${next}`} replace />;
  return <Outlet />;
};

export default ProtectedRoute;
