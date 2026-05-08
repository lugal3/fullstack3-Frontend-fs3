import React from 'react';
import { NavLink } from 'react-router-dom';
import './SidebarNav.css';
import { Home, Package, Warehouse, Truck, Settings } from 'lucide-react';

const SidebarNav = () => {
  // Ahora cada item tiene su ruta (path) correspondiente
  const navItems = [
    { name: 'Dashboard', icon: Home, path: '/' },
    { name: 'Inventario', icon: Package, path: '/inventario' },
    { name: 'Almacenes', icon: Warehouse, path: '/almacenes' },
    { name: 'Envíos', icon: Truck, path: '/envios' },
    { name: 'Ajustes', icon: Settings, path: '/ajustes' },
  ];

  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">
          <Warehouse size={24} strokeWidth={2.5} />
        </div>
        <span className="brand-name">
          Smart<span className="brand-accent">Logix</span>
        </span>
      </div>

      <ul className="nav-list">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <li key={index}>
              {/* NavLink añade la clase "active" automáticamente si la URL coincide */}
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={20} className="nav-icon" />
                {item.name}
              </NavLink>
            </li>
          );
        })}
      </ul>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">AD</div>
          <div className="user-info">
            <h4>Admin User</h4>
            <p>admin@smartlogix.com</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SidebarNav;