export default function Contacto() {
  return (
    <div className="contacto-page">
      {/* Encabezado */}
      <section className="contacto-hero">
        <div className="contenedor">
          <h1>
            CONTÁCTANOS EN <span className="texto-rojo">TRÁELO YA</span>
          </h1>
          <p>
            Escríbenos para consultar por accesorios de motos, productos importados o pedidos
            por encargo.
          </p>
        </div>
      </section>

      {/* Formulario y datos de contacto */}
      <section className="seccion">
        <div className="contenedor contacto-grid">
          <div className="contacto-formulario-caja">
            <h2 className="titulo-seccion">
              Envíanos un <span className="texto-rojo">mensaje</span>
            </h2>

            <form className="contacto-form">
              <div className="campo-grupo">
                <label htmlFor="nombre">Nombre completo *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="correo">Correo electrónico *</label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  placeholder="correo@ejemplo.com"
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="telefono">Teléfono / WhatsApp *</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  placeholder="+51 999 999 999"
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="asunto">Asunto *</label>
                <input
                  type="text"
                  id="asunto"
                  name="asunto"
                  placeholder="Ej. Consulta de accesorios o importación"
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="mensaje">Mensaje *</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows="5"
                  placeholder="Cuéntanos qué producto o accesorio estás buscando..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-rojo btn-enviar">
                Enviar mensaje
              </button>
            </form>
          </div>

          <div className="contacto-info">
            <h2 className="titulo-seccion">
              Canales <span className="texto-rojo">directos</span>
            </h2>

            <div className="tarjeta">
              <h3>Atención y consultas</h3>
              <p>WhatsApp: +51 999 999 999</p>
              <p>Horario: Lun - Sáb, 9:00 AM - 7:00 PM</p>
              <p>Cobertura: Envíos a nivel nacional</p>
            </div>

            <div className="tarjeta">
              <h3>Pedidos especiales</h3>
              <p>
                ¿Buscas algún accesorio de moto o producto importado en específico? Indícalo en
                el mensaje con los detalles.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}