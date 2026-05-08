import React from 'react';
import './ProductTable.css';
import { Edit2, Trash2 } from 'lucide-react';

// Este es un componente PRESENTACIONAL. 
// Solo recibe "products" y los dibuja. No maneja lógica de negocio.
const ProductTable = ({ products }) => {
  return (
    <div className="table-container">
      <table className="smart-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Nombre del Producto</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td><span className="sku-badge">{product.sku}</span></td>
              <td className="product-name">{product.nombre}</td>
              <td>${product.precio}</td>
              <td>
                <span className={`stock-indicator ${product.stock < 15 ? 'low' : 'good'}`}>
                  {product.stock}
                </span>
              </td>
              <td className="actions-cell">
                <button className="action-btn edit" title="Editar"><Edit2 size={16} /></button>
                <button className="action-btn delete" title="Eliminar"><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;