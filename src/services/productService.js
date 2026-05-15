const BASE_URL = import.meta.env.VITE_API_URL;

export async function getAllProducts() {
  const response = await fetch(`${BASE_URL}/products`);
  if (!response.ok) throw new Error('Error al obtener productos');
  return response.json();
}

export async function getAllWarehouses() {
  const response = await fetch(`${BASE_URL}/warehouses`);
  if (!response.ok) throw new Error('Error al obtener almacenes');
  return response.json();
}
