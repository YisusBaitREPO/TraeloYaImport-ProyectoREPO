export default function BuscarProducto({ busqueda, setBusqueda }) {
                                        //busqueda es un prop que obtiene lo que el usuario escribe
                                        
  return (
    <div className="filtro-bloque">
      <label htmlFor="buscar-producto">Buscar producto</label>
      <input
        type="text"
        id="buscar-producto"
        placeholder="Ej. casco, guantes, exploradoras..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}/>
    </div>
  );
}