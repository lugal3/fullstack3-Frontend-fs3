import React, { useState, useEffect } from 'react';
import ProductTable from '../components/ui/ProductTable';

// Este es el componente CONTENEDOR.
// Maneja el estado, llama a la API y le pasa los datos al componente presentacional.
const InventoryPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulamos la llamada a tu microservicio (ProductController)
  useEffect(() => {
    const fetchProducts = async () => {
      // En el futuro aquí usarás fetch() o axios a tu localhost:9090
      // Por ahora usamos datos falsos basados en el modelo de tu backend
      const mockData = [
        { id: 1, sku: "LAP-G002", nombre: "Laptop Gamer Nitro 5", precio: 850.50, stock: 10, warehouseId: 1 },
        { id: 2, sku: "TEC-M001", nombre: "Teclado Mecánico RGB", precio: 45.99, stock: 50, warehouseId: 1 },
        { id: 3, sku: "MON-U004", nombre: "Monitor UltraWide 34\"", precio: 320.00, stock: 5, warehouseId: 2 },
      ];
      
      setTimeout(() => {
        setProducts(mockData);
        setLoading(false);
      }, 1000); // Simulamos 1 segundo de carga
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <h1 style={{ color: '#0f172a', marginBottom: '8px' }}>Gestión de Inventario</h1>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>
        Administra los productos de los diferentes almacenes.
      </p>

      {loading ? (
        <p>Cargando productos desde el servidor...</p>
      ) : (
        // Aquí usamos nuestro componente presentacional
        <ProductTable products={products} />
      )}
    </div>
  );
};

export default InventoryPage;