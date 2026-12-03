import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { obtenerProductos } from '../JS/obtenerProductos';

export default function DetalleProducto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerProductos()
      .then((data) => {
        const encontrado = data.find((item) => item.id === Number(id));
        setProducto(encontrado || null);
        setCargando(false);
      })
      .catch(() => {
        setCargando(false);
      });
  }, [id]);

  if (cargando) {
    return (
      <section className="seccion">
        <div className="contenedor">
          <div className="tarjeta">
            <p>Cargando producto...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!producto) {
    return (
      <section className="seccion">
        <div className="contenedor">
          <div className="tarjeta">
            <h2>Producto no encontrado</h2>
            <p>El producto que buscas no existe o fue retirado del catálogo.</p>
            <Link to="/catalogo" className="btn-rojo" style={{ marginTop: '14px', display: 'inline-block' }}>
              Volver al catálogo
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="seccion">
      <div className="contenedor">
        <Link to="/catalogo" className="btn-volver">
          ← Volver al catálogo
        </Link>

        <div className="detalle-grid">
          <div className="detalle-img-caja">
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="detalle-img"
            />
          </div>

          <div className="detalle-info">
            <span className="producto-categoria">{producto.categoria}</span>
            <h1>{producto.nombre}</h1>
            <p className="detalle-precio">S/ {producto.precio.toFixed(2)}</p>
            <p className="detalle-desc">{producto.descripcion}</p>

            <div className="detalle-acciones">
              <Link to="/contacto" className="btn-rojo">
                Consultar por este producto
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}