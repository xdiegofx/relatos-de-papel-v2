import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import useCart from "../../hooks/useCart";
import CartDrawer from "../CartDrawer/CartDrawer";
import "./mainNavbar.css";

const navLinkClass = ({ isActive }) =>
  `nav-link main-navbar__link ${isActive ? "main-navbar__link--active" : ""}`;

function MainNavbar() {
  const location = useLocation();
  const isLanding = location.pathname === "/";

  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  if (isLanding) return null;

  const handleOpenCart = () => setIsCartOpen(true);
  const handleCloseCart = () => setIsCartOpen(false);

  return (
    <>
      <nav className="main-navbar navbar navbar-expand-lg navbar-dark bg-primary border-bottom">
        <div className="container-fluid">
          <Link className="navbar-brand main-navbar__brand" to="/home" aria-label="Ir a inicio">
            <img
              src="/logo-relatos-de-papel.png"
              alt="Relatos de Papel"
              className="main-navbar__logo"
            />
          </Link>

          {/* El carrito queda fuera del menú colapsable para que se vea también en móvil */}
          <div className="main-navbar__actions order-lg-last">
            <button
              className="btn btn-sm main-navbar__cart-btn"
              onClick={handleOpenCart}
              type="button"
              aria-label={`Abrir carrito, ${cartCount} libros`}
            >
              Carrito ({cartCount})
            </button>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNavbarCollapse"
              aria-controls="mainNavbarCollapse"
              aria-expanded="false"
              aria-label="Abrir menú"
            >
              <span className="navbar-toggler-icon" />
            </button>
          </div>

          <div className="collapse navbar-collapse" id="mainNavbarCollapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink to="/home" className={navLinkClass}>
                  Catálogo
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/recommended" className={navLinkClass}>
                  Recomendados
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/checkout" className={navLinkClass}>
                  Finalizar compra
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <CartDrawer isOpen={isCartOpen} onClose={handleCloseCart} />
    </>
  );
}

export default MainNavbar;
