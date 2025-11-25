import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ items = [] }) => {
  return (
    <aside className="panel-sidebar">
      <nav>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {items.map((it) => (
            <li key={it.to} style={{ marginBottom: 4 }}>
              <NavLink
                to={it.to}
                className={({ isActive }) => (isActive ? 'active' : '')}
                style={{ textDecoration: 'none' }}>
                {it.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
