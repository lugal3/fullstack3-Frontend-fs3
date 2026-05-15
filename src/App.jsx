import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import SidebarNav from './components/layout/SidebarNav';
import InventoryPage from './pages/InventoryPage';
import WarehousePage from './pages/WarehousePage';
// Componente temporal para el Dashboard
const DashboardPage = () => (
  <div>
    <h1 style={{ color: '#0f172a' }}>Dashboard Principal</h1>
    <p style={{ color: '#64748b' }}>Aquí irán los gráficos y métricas de SmartLogix.</p>
  </div>
);

// Componente genérico para las páginas en construcción
const PlaceholderPage = ({ title }) => (
  <div>
    <h1 style={{ color: '#0f172a' }}>{title}</h1>
    <p style={{ color: '#64748b' }}>Módulo en construcción...</p>
  </div>
);

function App() {
  return (
    // Router envuelve toda la aplicación para habilitar las rutas en la URL
    <Router>
      <div className="app-container">
        
        {/* El Sidebar ya no necesita recibir estado, React Router se encarga */}
        <SidebarNav />
        
        <main className="main-content">
          {/* Aquí definimos qué componente se carga según la URL */}
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/inventario" element={<InventoryPage />} />
            <Route path="/almacenes" element={<WarehousePage />} />
            <Route path="/envios" element={<PlaceholderPage title="Envíos" />} />
            <Route path="/ajustes" element={<PlaceholderPage title="Ajustes" />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;