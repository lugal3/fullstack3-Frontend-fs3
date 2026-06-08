import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useProducts } from './useProducts';
import * as productService from '../services/productService';

vi.mock('../services/productService', () => ({
  getAllProducts: vi.fn(),
}));

describe('useProducts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with loading true and empty products', () => {
    // Unresolved promise to keep it loading
    productService.getAllProducts.mockReturnValue(new Promise(() => {}));
    
    const { result } = renderHook(() => useProducts());

    expect(result.current.loading).toBe(true);
    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it('should set products and loading false on successful fetch', async () => {
    const mockData = [{ id: 1, name: 'Product 1' }];
    productService.getAllProducts.mockResolvedValue(mockData);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.products).toEqual(mockData);
    expect(result.current.error).toBeNull();
  });

  it('should set error and loading false on failed fetch', async () => {
    const errorMessage = 'Servicio temporalmente no disponible. Intente más tarde.';
    productService.getAllProducts.mockRejectedValue(new Error(errorMessage));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBe(errorMessage);
  });
});
