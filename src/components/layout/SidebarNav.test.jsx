import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SidebarNav from './SidebarNav';

describe('SidebarNav', () => {
  it('renders brand name and navigation items', () => {
    render(
      <MemoryRouter>
        <SidebarNav />
      </MemoryRouter>
    );

    expect(screen.getByText('Smart')).toBeInTheDocument();
    expect(screen.getByText('Logix')).toBeInTheDocument();
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Inventario')).toBeInTheDocument();
    expect(screen.getByText('Almacenes')).toBeInTheDocument();
    expect(screen.getByText('Envíos')).toBeInTheDocument();
    expect(screen.getByText('Ajustes')).toBeInTheDocument();
    
    expect(screen.getByText('Admin User')).toBeInTheDocument();
  });
});
