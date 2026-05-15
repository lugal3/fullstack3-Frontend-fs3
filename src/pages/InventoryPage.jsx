import React, { useState, useEffect } from 'react';
import ProductTable from '../components/ui/ProductTable';

// Componente CONTENEDOR que conecta con el BFF
const InventoryPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Llamada al orquestador en el puerto 8085
        const response = await fetch('http://localhost:8082/api/dashboard');

        if (!response.ok) {
          throw new Error('Error en la respuesta del servidor');
        }

        const data = await response.json();

        // Usamos 'listaProductos' que es el nombre definido en el BffController
        setProducts(data.listaProductos || []);
        setLoading(false);
      } catch (error) {
        console.error("Error conectando con el BFF:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); // El arreglo vacío asegura que solo se ejecute al cargar la página

  return (
    <div>
      <h1 style={{ color: '#0f172a', marginBottom: '8px' }}>Gestión de Inventario</h1>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>
        Administra los productos unificados desde el BFF.
      </p>

      {loading ? (
        <p>Cargando productos desde el servidor...</p>
      ) : (
        <ProductTable products={products} />
      )}
    </div>
  );
};

export default InventoryPage;