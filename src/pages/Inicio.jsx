import { Link } from 'react-router-dom';

export default function Inicio() {
  return (
    <div className="inicio-page">
      {/* Portada principal */}
      <section className="hero">
        <img
          src="/media/img/hero-moto.png"
          alt="Motorizado en moto deportiva"
          className="hero-img"
        />
        <div className="hero-overlay"></div>
        <div className="contenedor hero-contenido">
          <h1>
            EQUIPA TU RUTA CON <span className="texto-rojo">TRÁELO YA</span>
          </h1>

          <p>
            Accesorios para motos y productos importados seleccionados para rodar con estilo,
            seguridad y potencia.
          </p>
          <Link to="/catalogo" className="btn-rojo">
            Ver catálogo
          </Link>
        </div>
      </section>

      {/* Categorías principales */}
      <section className="seccion">
        <div className="contenedor">
          <h2 className="titulo-seccion">
            Categorías <span className="texto-rojo">principales</span>
          </h2>

          <div className="grid-tarjetas">
            <div className="tarjeta">
              <img src="media/img/inicio-tarjeta1.png" alt="Collage tarjeta de accesosrios para moto" />
              <h3>Accesorios de motos</h3>
              <p>Guantes, cascos, iluminación, espejos y detalles para tu máquina.</p>
            </div>

            <div className="tarjeta">
                <img src="media/img/inicio-tarjeta2.png" alt="Collage tarjeta de accesosrios para moto" />
              <h3>Protección y ruta</h3>
              <p>Equipamiento pensado para viajes largos, lluvia y uso diario en ciudad.</p>
            </div>

            <div className="tarjeta">
                <img src="media/img/inicio-tarjeta3.png" alt="Collage tarjeta de accesosrios para moto" />
              <h3>Importaciones y más</h3>
              <p>Otros productos importados y novedades que van llegando al stock.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Razones para elegirnos */}
      <section className="seccion seccion-oscura">
        <div className="contenedor">
          <h2 className="titulo-seccion">
            ¿Por qué <span className="texto-rojo">Tráelo Ya</span>?
          </h2>

          <div className="grid-tarjetas">
            <div className="tarjeta-oscura">
              <h3>Selección directa</h3>
              <p>Productos elegidos con enfoque práctico y buen acabado.</p>
            </div>

            <div className="tarjeta-oscura">
              <h3>Atención directa</h3>
              <p>Resolvemos tus dudas sin rodeos antes de que pidas.</p>
            </div>

            <div className="tarjeta-oscura">
              <h3>Envíos coordinados</h3>
              <p>Despachos claros y ordenados para que recibas lo que pediste.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}