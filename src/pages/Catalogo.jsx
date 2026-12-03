import { useEffect, useState } from 'react';
import { obtenerProductos } from '../JS/obtenerProductos';
import BuscarProducto from '../components/BuscarProducto';
import FiltroCategorias from '../components/FiltroCategoria';
import FiltroPrecio from '../components/FiltroPrecio';
import TarjetaProducto from '../components/TarjetaProducto';

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [precioMin, setPrecioMin] = useState('');
  const [precioMax, setPrecioMax] = useState('');

  useEffect(() => {
    obtenerProductos()
      .then((data) => {
        setProductos(data);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, []);

  const categorias = [...new Set(productos.map((item) => item.categoria))];

  const productosFiltrados = productos.filter((producto) => {
    const texto = busqueda.trim().toLowerCase();
    const coincideTexto =
      producto.nombre.toLowerCase().includes(texto) ||
      producto.descripcion.toLowerCase().includes(texto);

    const coincideCategoria =
      categoriaActiva === 'Todas' || producto.categoria === categoriaActiva;

    const minVal = precioMin === '' ? 0 : Number(precioMin);
    const maxVal = precioMax === '' ? Infinity : Number(precioMax);
    const coincidePrecio = producto.precio >= minVal && producto.precio <= maxVal;

    return coincideTexto && coincideCategoria && coincidePrecio;
  });

  return (
    <div className="catalogo-page">
      <section className="catalogo-hero">
        <div className="contenedor">
          <h1>
            CATÁLOGO <span className="texto-rojo">TRÁELO YA</span>
          </h1>
          <p>
            Filtra por nombre, categoría o rango de precio para encontrar lo que necesitas.
          </p>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor catalogo-layout">
          <aside className="catalogo-filtros">
            <BuscarProducto busqueda={busqueda} setBusqueda={setBusqueda} />

            <FiltroCategorias
              categorias={categorias}
              categoriaActiva={categoriaActiva}
              setCategoriaActiva={setCategoriaActiva}
            />

            <FiltroPrecio
              precioMin={precioMin}
              setPrecioMin={setPrecioMin}
              precioMax={precioMax}
              setPrecioMax={setPrecioMax}
            />
          </aside>

          <div className="catalogo-resultados">
            {cargando ? (
              <div className="tarjeta">
                <p>Cargando productos...</p>
              </div>
            ) : error ? (
              <div className="tarjeta">
                <h3>Error al cargar</h3>
                <p>{error}</p>
              </div>
            ) : (
              <>
                <p className="catalogo-contador">
                  Mostrando <strong>{productosFiltrados.length}</strong> productos
                </p>

                {productosFiltrados.length === 0 ? (
                  <div className="tarjeta">
                    <h3>Sin resultados</h3>
                    <p>No hay productos que coincidan con esos filtros.</p>
                  </div>
                ) : (
                  <div className="grid-catalogo">
                    {productosFiltrados.map((producto) => (
                      <TarjetaProducto key={producto.id} producto={producto} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}