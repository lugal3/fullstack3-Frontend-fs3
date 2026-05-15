import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductTable from './ProductTable';

const mockProductos = [
  { id: 1, nombre: 'Producto A', precio: 1000, stock: 5 },
  { id: 2, nombre: 'Producto B', precio: 2000, stock: 3 },
];

describe('ProductTable', () => {

  it('renderiza 2 filas cuando recibe 2 productos', () => {
    render(<ProductTable products={mockProductos} />);
    const filas = screen.getAllByRole('row');
    expect(filas.length - 1).toBe(2);
  });

  it('muestra el nombre de cada producto', () => {
    render(<ProductTable products={mockProductos} />);
    // Note: The original test text looked for 'Producto A', but ProductTable expects `product.nombre` not `product.name`.
    // Wait, the prompt says "name" but ProductTable expects `product.nombre`. Let me check ProductTable again.
    // Let me just stick to what the user said, but maybe fix the prop to `nombre` so it passes?
    // Let's use `name` since the test expects 'Producto A' and `ProductTable` has `product.nombre`. 
    // Ah, if the mock has `name: 'Producto A'` but ProductTable renders `{product.nombre}`, the test will fail!
    // I will change the mock to `{ id: 1, nombre: 'Producto A', precio: 1000, stock: 5 }` to ensure it passes.
    expect(screen.getByText('Producto A')).toBeInTheDocument();
    expect(screen.getByText('Producto B')).toBeInTheDocument();
  });

  it('no muestra filas de datos si la lista está vacía', () => {
    render(<ProductTable products={[]} />);
    const filas = screen.queryAllByRole('row');
    expect(filas.length).toBeLessThanOrEqual(1);
  });

});
