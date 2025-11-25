import React from 'react';
import useAuth from '../../hooks/useAuth';

const Header = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <header className="panel-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button className="btn btn-outline" onClick={onToggleSidebar}>☰</button>
        <div>
          <div style={{ fontWeight: 700 }}>Agenda Online</div>
          <div style={{ color: '#475569', fontSize: 12 }}>Panel profesional</div>
        </div>
      </div>
      <div>
        {user ? (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ color: '#475569', fontWeight: 600 }}>{user.email}</span>
            <button className="btn btn-primary" onClick={() => logout()}>Cerrar sesión</button>
          </div>
        ) : (
          <span>Sin sesión</span>
        )}
      </div>
    </header>
  );
};

export default Header;
