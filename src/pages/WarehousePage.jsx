import { useWarehouses } from '../hooks/useWarehouses';
import { Spinner }       from '../components/ui/Spinner';
import { ErrorMessage }  from '../components/ui/ErrorMessage';

export default function WarehousePage() {
  const { warehouses, loading, error } = useWarehouses();

  if (loading) return <Spinner mensaje="Cargando almacenes..." />;
  if (error)   return <ErrorMessage mensaje={error} />;

  return (
    <div>
      <h1>Almacenes</h1>
      <table border="1" cellPadding="8"
        style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Ubicación</th>
          </tr>
        </thead>
        <tbody>
          {warehouses.map(wh => (
            <tr key={wh.id}>
              <td>{wh.id}</td>
              <td>{wh.name}</td>
              <td>{wh.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
