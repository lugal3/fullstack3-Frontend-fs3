const BASE_URL = import.meta.env.VITE_API_URL;

export async function getAllProducts() {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    
    if (!response.ok) {
      // Si el BFF devuelve un error 500 o 503 (Circuit breaker abierto)
      throw new Error(`Error del servidor: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error("Fallo la comunicación con el BFF:", error);
    // Lanzamos un error amigable para que el Custom Hook lo atrape
    throw new Error('Servicio temporalmente no disponible. Intente más tarde.');
  }
}

export async function getAllWarehouses() {
  try {
    const response = await fetch(`${BASE_URL}/warehouses`);
    
    if (!response.ok) {
      throw new Error(`Error del servidor: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error("Fallo la comunicación con el BFF:", error);
    throw new Error('Servicio temporalmente no disponible. Intente más tarde.');
  }
}
