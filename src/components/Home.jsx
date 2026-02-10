import { Link } from "react-router";

function Home() {
  return (
    <section className="home">
      <div className="home__hero">
        <div className="home__content">
          <p className="home__eyebrow">Misiones rápidas</p>
          <h2 className="home__title">Protege el cargamento</h2>
          <p className="home__lead">
            Grogu es adorable, pero tiene hambre. Lanza el dado, controla los suministros
            y guía a Grogu hasta la última casilla.
          </p>
          <div className="home__actions">
            <Link className="home__cta" to="/game">Jugar ahora</Link>
            <Link className="home__ghost" to="/instructions">Ver instrucciones</Link>
          </div>
        </div>
        <div className="home__card">
          <div className="home__stat">
            <span className="home__stat-label">Objetivo</span>
            <span className="home__stat-value">Llegar a la casilla 6</span>
          </div>
          <div className="home__stat">
            <span className="home__stat-label">Riesgo</span>
            <span className="home__stat-value">Se come el cargamento</span>
          </div>
          <div className="home__stat">
            <span className="home__stat-label">Recursos</span>
            <span className="home__stat-value">🍪 🥚 🐸</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
