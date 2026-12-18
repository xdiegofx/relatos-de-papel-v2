import { Link } from "react-router-dom";
import useCart from "../../hooks/useCart";
import CartItem from "../CartItem/CartItem";
import "./cartDrawer.css";

function CartDrawer({ isOpen, onClose }) {
  const { cartItems, cartTotal, clearCart } = useCart();

  return (
    <div className={`cart-drawer ${isOpen ? "cart-drawer--open" : ""}`}>
      <div className="cart-drawer__overlay" onClick={onClose} />

      <aside className="cart-drawer__panel">
        <div className="cart-drawer__header">
          <h5 className="mb-0">Carrito</h5>
          <button className="btn btn-sm btn-outline-secondary" onClick={onClose}>
            Cerrar
          </button>
        </div>

        <div className="cart-drawer__body">
          {cartItems.length === 0 && (
            <div className="alert alert-light mb-0">
              Tu carrito está vacío.
            </div>
          )}

          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} compact />
          ))}
        </div>

        <div className="cart-drawer__footer">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <strong>Total</strong>
            <strong>${Number(cartTotal).toLocaleString("es-CO")}</strong>
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-secondary w-50"
              onClick={clearCart}
              disabled={cartItems.length === 0}
            >
              Vaciar
            </button>

            <Link
              to="/checkout"
              className={`btn btn-primary w-50 ${
                cartItems.length === 0 ? "disabled" : ""
              }`}
              onClick={onClose}
            >
              Finalizar compra
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default CartDrawer;
