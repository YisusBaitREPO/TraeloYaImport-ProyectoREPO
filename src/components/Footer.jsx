import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor footer-grid">
        <div className="footer-marca">
          <h3>TRÁELO <span className="texto-rojo">YA</span></h3>
          <p className="subtitulo-logo">importaciones</p>
          <p className="footer-desc">
            Accesorios para motos, equipamiento y productos importados directo a tus manos.
          </p>
        </div>

        <div className="footer-enlaces">
          <h4>Navegación</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/catalogo">Catálogo</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-contacto">
          <h4>Atención al Cliente</h4>
          <p>Envíos a todo el país</p>
          <p>WhatsApp: +51 999 999 999</p>
          <p>Lun - Sáb: 9:00 AM - 7:00 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Tráelo Ya Importaciones. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}