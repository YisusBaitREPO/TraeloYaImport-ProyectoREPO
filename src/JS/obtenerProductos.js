export async function obtenerProductos() {
  const respuesta = await fetch('/data/products.json');

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los productos');
  }

  const datos = await respuesta.json();
  return datos;
}