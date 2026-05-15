import { useProducts }  from '../hooks/useProducts';
import ProductTable from '../components/ui/ProductTable';
import { Spinner }      from '../components/ui/Spinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export default function InventoryPage() {
  const { products, loading, error } = useProducts();

  if (loading) return <Spinner mensaje="Cargando inventario..." />;
  if (error)   return <ErrorMessage mensaje={error} />;

  return (
    <div>
      <h1>Inventario de Productos</h1>
      <ProductTable products={products} />
    </div>
  );
}