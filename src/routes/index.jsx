import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Landing from '../pages/Landing';
import LandingLayout from '../layouts/LandingLayout';
import Placeholder from '../pages/Placeholder';
import ProtectedRoute from './ProtectedRoute';
import AuthLayout from '../components/layout/AuthLayout';
import AdminLayout from '../components/layout/AdminLayout';
import AdminRoute from './AdminRoute';

import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import PublicProfile from '../pages/public/PublicProfile';
import BookingFlow from '../pages/public/BookingFlow';
import CancelAppointment from '../pages/public/CancelAppointment';

import Dashboard from '../pages/private/Dashboard';
import AppointmentsList from '../pages/private/AppointmentsList';
import AppointmentDetail from '../pages/private/AppointmentDetail';
import Calendar from '../pages/private/Calendar';
import ClientsList from '../pages/private/ClientsList';
import ClientDetail from '../pages/private/ClientDetail';
import Services from '../pages/private/Services';
import Availability from '../pages/private/Availability';
import Profile from '../pages/private/Profile';
import Settings from '../pages/private/Settings';

import AdminLogin from '../pages/admin/AdminLogin';
import AdminProfessionals from '../pages/admin/AdminProfessionals';
import AdminProfessionalDetail from '../pages/admin/AdminProfessionalDetail';

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      {/* Public routes and landing */}
      <Route path="/" element={<LandingLayout />}>
        <Route index element={<Landing />} />
        <Route path="p/:slug" element={<PublicProfile />} />
        <Route path="p/:slug/book" element={<BookingFlow />} />
        <Route path="cancel/:token" element={<CancelAppointment />} />
      </Route>

      {/* Auth routes */}
      <Route path="/" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {/* Private (protected) routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="appointments" element={<AppointmentsList />} />
          <Route path="appointments/:id" element={<AppointmentDetail />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="clients" element={<ClientsList />} />
          <Route path="clients/:id" element={<ClientDetail />} />
          <Route path="services" element={<Services />} />
          <Route path="availability" element={<Availability />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="login" element={<AdminLogin />} />
        <Route element={<AdminRoute />}>
          <Route path="professionals" element={<AdminProfessionals />} />
          <Route path="professionals/:id" element={<AdminProfessionalDetail />} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
