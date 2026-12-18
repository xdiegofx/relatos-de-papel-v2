import { useNavigate, Link } from "react-router-dom";
import useCart from "../../hooks/useCart";
import CartItem from "../../components/CartItem/CartItem";
import "./checkoutPage.css";

function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();

  const handlePay = () => {
    
    alert("Compra realizada con éxito");

    clearCart();

    navigate("/home");
  };

  return (
    <div className="checkout-page container-fluid py-4">
      <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
        <h2 className="checkout-page__title mb-0">Finalizar compra</h2>

        <Link to="/home" className="btn btn-outline-secondary btn-sm">
          Seguir comprando
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <div className="alert alert-warning">
          No tienes productos en el carrito.
        </div>
      ) : (
        <div className="row g-3">
        
          <div className="col-12 col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="mb-3">Resumen de tu pedido</h5>

                <div className="checkout-page__items">
                  {cartItems.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>

         
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="mb-3">Total</h5>

                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-muted">Subtotal</span>
                  <strong>${Number(cartTotal).toLocaleString("es-CO")}</strong>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted">Envío</span>
                  <strong>$0</strong>
                </div>

                <hr />

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted">Total a pagar</span>
                  <strong className="checkout-page__total">
                    ${Number(cartTotal).toLocaleString("es-CO")}
                  </strong>
                </div>

                <button className="btn btn-primary w-100" onClick={handlePay}>
                  Pagar
                </button>

                <button
                  className="btn btn-outline-secondary w-100 mt-2"
                  onClick={clearCart}
                >
                  Vaciar carrito
                </button>

                <small className="text-muted d-block mt-3">
                  Nota: el pago es una simulación según la actividad.
                </small>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CheckoutPage;

