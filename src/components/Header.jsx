import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [tema, setTema] = useState(() => localStorage.getItem('tema') || 'claro');

  useEffect(() => {
    if (tema === 'oscuro') {
      document.body.classList.add('tema-oscuro');
    } else {
      document.body.classList.remove('tema-oscuro');
    }
    localStorage.setItem('tema', tema);
  }, [tema]);

  return (
    <header className="header">
      <div className="contenedor header-contenido">
        <Link to="/" className="logo-link">
          <img
            src="/media/img/LogoPrin.png"
            alt="Tráelo Ya Importaciones"
            className="logo-img"
          />
        </Link>

        <nav className="nav-menu">
          <Link to="/" className="nav-link">Inicio</Link>
          <Link to="/nosotros" className="nav-link">Nosotros</Link>
          <Link to="/catalogo" className="nav-link">Catálogo</Link>
          <Link to="/contacto" className="nav-link">Contacto</Link>
        </nav>

        <select
          aria-label="Seleccionar tema"
          className="selector-tema"
          value={tema}
          onChange={(e) => setTema(e.target.value)}
        >
          <option value="claro">Modo Claro</option>
          <option value="oscuro">Modo Oscuro</option>
        </select>
      </div>
    </header>
  );
}