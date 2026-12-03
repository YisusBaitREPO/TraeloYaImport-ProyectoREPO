export default function FiltroPrecio({ precioMin, setPrecioMin, precioMax, setPrecioMax }) {
  return (
    <div className="filtro-bloque">
      <span className="filtro-titulo">Rango de precio (S/)</span>
      <div className="rango-precio-inputs">
        <div className="precio-campo">
          <label htmlFor="precio-min">Mínimo</label>
          <input
            type="number"
            id="precio-min"
            min="0"
            placeholder="0"
            value={precioMin}
            onChange={(e) => setPrecioMin(e.target.value)}
          />
        </div>

        <div className="precio-campo">
          <label htmlFor="precio-max">Máximo</label>
          <input
            type="number"
            id="precio-max"
            min="0"
            placeholder="500"
            value={precioMax}
            onChange={(e) => setPrecioMax(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}