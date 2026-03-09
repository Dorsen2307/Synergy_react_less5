import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavMenu.css';

const NavMenu = () => {
  const menuItems = [
    { path: '/', label: '🏠 Главная' },
    { path: '/redirect', label: '🔄 Redirect' },
    { path: '/close', label: '❌ Закрыть' },
    { path: '/open', label: '🔗 Открыть' }
  ];

  return (
    <nav className="nav-menu">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-text">React - ДЗ Тема №5</span>
        </div>
        <ul className="nav-links">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default NavMenu;