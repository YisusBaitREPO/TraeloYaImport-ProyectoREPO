export default function FiltroCategorias({ categorias, categoriaActiva, setCategoriaActiva }) {
  return (
    <div className="filtro-bloque">
      <span className="filtro-titulo">Categorías</span>
      <div className="categorias-lista">
        <button
          type="button"
          className={categoriaActiva === 'Todas' ? 'btn-categoria activo' : 'btn-categoria'}
          onClick={() => setCategoriaActiva('Todas')}
        >
          Todas
        </button>

        {categorias.map((categoria) => (
          <button
            key={categoria}
            type="button"
            className={categoriaActiva === categoria ? 'btn-categoria activo' : 'btn-categoria'}
            onClick={() => setCategoriaActiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>
    </div>
  );
}