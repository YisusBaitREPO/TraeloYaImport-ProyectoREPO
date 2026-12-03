import { Link } from 'react-router-dom';

export default function TarjetaProducto({ producto }) {
  return (
    <article className="tarjeta-producto">
      <div className="producto-img-caja">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="producto-img"
        />
      </div>

      <div className="producto-cuerpo">
        <span className="producto-categoria">{producto.categoria}</span>
        <h3>{producto.nombre}</h3>
        <p className="producto-desc">{producto.descripcion}</p>
        <p className="producto-precio">S/ {producto.precio.toFixed(2)}</p>

        <Link to={`/catalogo/${producto.id}`} className="btn-rojo btn-detalle">
          Ver detalles
        </Link>
      </div>
    </article>
  );
}