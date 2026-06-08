import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useWarehouses } from './useWarehouses';
import * as productService from '../services/productService';

vi.mock('../services/productService', () => ({
  getAllWarehouses: vi.fn(),
}));

describe('useWarehouses', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with loading true and empty warehouses', () => {
    productService.getAllWarehouses.mockReturnValue(new Promise(() => {}));
    
    const { result } = renderHook(() => useWarehouses());

    expect(result.current.loading).toBe(true);
    expect(result.current.warehouses).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it('should set warehouses and loading false on successful fetch', async () => {
    const mockData = [{ id: 1, name: 'Warehouse 1' }];
    productService.getAllWarehouses.mockResolvedValue(mockData);

    const { result } = renderHook(() => useWarehouses());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.warehouses).toEqual(mockData);
    expect(result.current.error).toBeNull();
  });

  it('should set error and loading false on failed fetch', async () => {
    const errorMessage = 'Servicio temporalmente no disponible. Intente más tarde.';
    productService.getAllWarehouses.mockRejectedValue(new Error(errorMessage));

    const { result } = renderHook(() => useWarehouses());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.warehouses).toEqual([]);
    expect(result.current.error).toBe(errorMessage);
  });
});
