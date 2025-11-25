import React from 'react';
import { Outlet } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  return (
    <div>
      <header style={{ padding: 12, background: '#111', color: '#fff' }}>Admin Panel</header>
      <main style={{ padding: 24 }}>{children || <Outlet />}</main>
    </div>
  );
};

export default AdminLayout;
