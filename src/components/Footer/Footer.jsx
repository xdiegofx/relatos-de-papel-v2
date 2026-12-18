import "./footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer border-top bg-light">
      <div className="container py-4">
        <div className="row g-3 align-items-center">
          <div className="col-md-6">
            <div className="fw-semibold">Relatos de Papel</div>
            <div className="text-muted small">Tienda de libros. © {year}</div>
          </div>

          <div className="col-md-6">
            <ul className="nav justify-content-md-end">
              <li className="nav-item">
                <a className="nav-link px-2 text-muted footer__link" href="#">
                  Términos
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-2 text-muted footer__link" href="#">
                  Privacidad
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-2 text-muted footer__link" href="#">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
