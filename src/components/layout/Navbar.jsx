import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <div className="logo">AO</div>
          <div>
            <div style={{ fontSize: 14, color: 'var(--text)' }}>Agenda Online</div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>Software para profesionales</div>
          </div>
        </div>

        <div className="nav-links">
          <Link to="/">Inicio</Link>
          <Link to="/p/sample-professional">Reservar</Link>
          <Link to="/about">Acerca</Link>
          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Registro</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard">Panel</Link>
              <button className="btn btn-ghost" onClick={() => logout()}>Cerrar sesión</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
