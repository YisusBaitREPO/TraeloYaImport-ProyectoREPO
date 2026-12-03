export default function Nosotros() {
  return (
    <div className="nosotros-page">
      {/* Encabezado de la sección */}
      <section className="nosotros-hero">
        <div className="contenedor">
          <h1>
            SOBRE <span className="texto-rojo">TRÁELO YA</span>
          </h1>
          <p>
            Conoce quiénes somos, cómo trabajamos y nuestro enfoque en accesorios para motos
            y productos importados.
          </p>
        </div>
      </section>

      {/* Historia / Quiénes somos + espacio para imagen */}
      <section className="seccion">
        <div className="contenedor nosotros-grid">
          <div className="nosotros-texto">
            <h2 className="titulo-seccion">
              Nuestra <span className="texto-rojo">historia</span>
            </h2>
            <p>
              Tráelo Ya Importaciones nace con la idea de acercar accesorios de motos,
              equipamiento y otros productos importados de forma directa y clara.
            </p>
            <p>
              Buscamos ofrecer opciones prácticas y con buen acabado tanto para el día a día
              en moto como para quienes buscan novedades importadas.
            </p>
          </div>

          <div className="espacio-imagen">
            {/* Espacio listo para poner una imagen de moto, taller o productos */}
            <img
              src="/media/img/nosotros-1.png"
              alt="Espacio para imagen de Tráelo Ya"
              className="img-bloque"
            />
          </div>
        </div>
      </section>

      {/* Misión y Visión con tarjetas */}
      <section className="seccion seccion-oscura">
        <div className="contenedor">
          <h2 className="titulo-seccion">
            Lo que nos <span className="texto-rojo">mueve</span>
          </h2>

          <div className="grid-tarjetas">
            <div className="tarjeta-oscura">
              <h3>Misión</h3>
              <p>
                Facilitar el acceso a accesorios para motos y productos importados con buena
                atención, precios claros y trato directo.
              </p>
            </div>

            <div className="tarjeta-oscura">
              <h3>Visión</h3>
              <p>
                Consolidarnos como una tienda de confianza en accesorios de ruta e importaciones,
                ampliando catálogo según lo que pide la comunidad.
              </p>
            </div>

            <div className="tarjeta-oscura">
              <h3>Compromiso</h3>
              <p>
                Mantener comunicación directa, revisar cada pedido y seguir sumando opciones
                útiles sin vueltas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Espacio extra para imagen o banner secundario */}
      <section className="seccion">
        <div className="contenedor">
          <h2 className="titulo-seccion">
            En <span className="texto-rojo">camino</span>
          </h2>

          <div className="espacio-imagen espacio-imagen-amplio">
            {/* Espacio listo para una foto panorámica, grupo de motos o exhibición */}
            <img
              src="/media/img/nosotros-2.png"
              alt="Espacio para imagen secundaria en Nosotros"
              className="img-bloque"
            />
          </div>
        </div>
      </section>
    </div>
  );
}