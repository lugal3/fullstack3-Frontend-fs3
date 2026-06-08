import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import WarehousePage from './WarehousePage';
import { useWarehouses } from '../hooks/useWarehouses';

vi.mock('../hooks/useWarehouses', () => ({
  useWarehouses: vi.fn(),
}));

describe('WarehousePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading spinner when loading is true', () => {
    useWarehouses.mockReturnValue({ warehouses: [], loading: true, error: null });
    render(<WarehousePage />);
    expect(screen.getByText('Cargando almacenes...')).toBeInTheDocument();
  });

  it('renders error message when there is an error', () => {
    const errorMsg = 'Error al conectar con el servidor';
    useWarehouses.mockReturnValue({ warehouses: [], loading: false, error: errorMsg });
    render(<WarehousePage />);
    expect(screen.getByText(`⚠️ ${errorMsg}`)).toBeInTheDocument();
  });

  it('renders the warehouse table when data is loaded', () => {
    const mockWarehouses = [
      { id: 1, name: 'Warehouse Norte', location: 'Ciudad Norte' }
    ];
    useWarehouses.mockReturnValue({ warehouses: mockWarehouses, loading: false, error: null });
    render(<WarehousePage />);
    
    expect(screen.getByText('Almacenes')).toBeInTheDocument();
    expect(screen.getByText('Warehouse Norte')).toBeInTheDocument();
    expect(screen.getByText('Ciudad Norte')).toBeInTheDocument();
  });
});
