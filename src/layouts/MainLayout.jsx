import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/ui/Header';
import Sidebar from '../components/ui/Sidebar';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/appointments', label: 'Citas' },
  { to: '/calendar', label: 'Calendario' },
  { to: '/clients', label: 'Clientes' },
  { to: '/services', label: 'Servicios' },
  { to: '/availability', label: 'Disponibilidad' },
  { to: '/profile', label: 'Perfil' },
  { to: '/settings', label: 'Ajustes' }
];

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="panel-shell">
      {!collapsed && <Sidebar items={navItems} />}
      <div className="panel-main">
        <Header onToggleSidebar={() => setCollapsed((s) => !s)} />
        <main style={{ padding: 12 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
