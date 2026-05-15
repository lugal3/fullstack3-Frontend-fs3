import { useState, useEffect } from 'react';
import { getAllWarehouses } from '../services/productService';

export function useWarehouses() {
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);

  useEffect(() => {
    getAllWarehouses()
      .then(data => setWarehouses(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { warehouses, loading, error };
}
