import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import InventoryPage from './InventoryPage';
import { useProducts } from '../hooks/useProducts';

vi.mock('../hooks/useProducts', () => ({
  useProducts: vi.fn(),
}));

// Mock simple de ProductTable para evitar probar todo su interior aquí
vi.mock('../components/ui/ProductTable', () => ({
  default: ({ products }) => <div data-testid="product-table">Tabla con {products.length} productos</div>
}));

describe('InventoryPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading spinner when loading is true', () => {
    useProducts.mockReturnValue({ products: [], loading: true, error: null });
    render(<InventoryPage />);
    expect(screen.getByText('Cargando inventario...')).toBeInTheDocument();
  });

  it('renders error message when there is an error', () => {
    const errorMsg = 'Error al conectar con el servidor';
    useProducts.mockReturnValue({ products: [], loading: false, error: errorMsg });
    render(<InventoryPage />);
    expect(screen.getByText(`⚠️ ${errorMsg}`)).toBeInTheDocument();
  });

  it('renders the product table when data is loaded', () => {
    useProducts.mockReturnValue({ products: [{ id: 1, name: 'Product A' }], loading: false, error: null });
    render(<InventoryPage />);
    
    expect(screen.getByText('Inventario de Productos')).toBeInTheDocument();
    expect(screen.getByTestId('product-table')).toBeInTheDocument();
    expect(screen.getByText('Tabla con 1 productos')).toBeInTheDocument();
  });
});
