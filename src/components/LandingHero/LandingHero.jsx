import { Link } from "react-router-dom";
import "./landingHero.css";

function LandingHero() {
  return (
    <section className="landing-hero">
      <div className="landing-hero__badge">Edición especial</div>

      <h1 className="landing-hero__title">
        Relatos de Papel
      </h1>

      <p className="landing-hero__subtitle">
        Un espacio para descubrir lecturas breves y memorables. Explora por categorías,
        guarda tus favoritos en el carrito y finaliza tu compra en segundos.
      </p>

      <div className="landing-hero__cta">
        <Link to="/home" className="btn btn-primary">
          Explorar catálogo
        </Link>
      </div>

      <div className="landing-hero__highlights">
        <div className="landing-hero__highlight">
          <div className="landing-hero__highlight-number">20</div>
          <div className="landing-hero__highlight-text">Libros con portada</div>
        </div>

        <div className="landing-hero__highlight">
          <div className="landing-hero__highlight-number">6+</div>
          <div className="landing-hero__highlight-text">Categorías</div>
        </div>

        <div className="landing-hero__highlight">
          <div className="landing-hero__highlight-number">1</div>
          <div className="landing-hero__highlight-text">Carrito global</div>
        </div>
      </div>

      
    </section>
  );
}

export default LandingHero;
