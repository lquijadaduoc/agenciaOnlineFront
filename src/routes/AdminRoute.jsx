import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Simple admin guard: requires backend token and role/admin flag from backend user info
const AdminRoute = ({ redirectTo = '/admin/login' }) => {
  const { backendToken, backendUser } = useAuth();
  const location = useLocation();

  const isAdmin =
    backendUser?.role === 'ADMIN' ||
    backendUser?.role === 'admin' ||
    (Array.isArray(backendUser?.roles) && backendUser.roles.includes('ADMIN'));

  if (backendToken && !backendUser) return <div style={{ padding: 24 }}>Validando acceso...</div>;
  const next = encodeURIComponent(`${location.pathname}${location.search || ''}`);
  if (!backendToken) return <Navigate to={`${redirectTo}?next=${next}`} replace />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;

  return <Outlet />;
};

export default AdminRoute;
