import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getAllProducts, getAllWarehouses } from './productService';

describe('productService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  describe('getAllProducts', () => {
    it('returns products on a successful response', async () => {
      const mockProducts = [{ id: 1, name: 'Product A' }];
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      });

      const data = await getAllProducts();
      expect(global.fetch).toHaveBeenCalledWith(`${import.meta.env.VITE_API_URL}/products`);
      expect(data).toEqual(mockProducts);
    });

    it('throws a server error if response is not ok', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      await expect(getAllProducts()).rejects.toThrow('Servicio temporalmente no disponible. Intente más tarde.');
    });

    it('throws a generic error if fetch fails (e.g. network error)', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(getAllProducts()).rejects.toThrow('Servicio temporalmente no disponible. Intente más tarde.');
    });
  });

  describe('getAllWarehouses', () => {
    it('returns warehouses on a successful response', async () => {
      const mockWarehouses = [{ id: 1, name: 'Warehouse A' }];
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockWarehouses,
      });

      const data = await getAllWarehouses();
      expect(global.fetch).toHaveBeenCalledWith(`${import.meta.env.VITE_API_URL}/warehouses`);
      expect(data).toEqual(mockWarehouses);
    });

    it('throws a server error if response is not ok', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 503,
      });

      await expect(getAllWarehouses()).rejects.toThrow('Servicio temporalmente no disponible. Intente más tarde.');
    });

    it('throws a generic error if fetch fails (e.g. network error)', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(getAllWarehouses()).rejects.toThrow('Servicio temporalmente no disponible. Intente más tarde.');
    });
  });
});
