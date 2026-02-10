import { Link } from "react-router";

function Header() {
  return (
    <header className="header">
      <div className="header__content">
        <div>
          <p className="header__eyebrow">Proyecto de React</p>
          <h1>¡Cuidado con Grogu!</h1>
          <p className="header__subtitle">
            Un mini juego de estrategia rápida.
          </p>
        </div>
        <nav className="header__nav">
          <Link className="header__link" to="/">Inicio</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
