import useCart from "../../hooks/useCart";
import "./cartItem.css";

const formatPrice = (value) => `$${Number(value).toLocaleString("es-CO")}`;

// Una fila del carrito. Se usa en el carrito desplegable (variante "compact")
// y en la vista de checkout (variante por defecto, con subtotal).
function CartItem({ item, compact = false }) {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <div className={`cart-item ${compact ? "cart-item--compact" : ""}`}>
      <img className="cart-item__image" src={item.cover} alt={item.titulo} />

      <div className="cart-item__info">
        <div className="cart-item__title">{item.titulo}</div>
        <div className="cart-item__price">{formatPrice(item.precio)} c/u</div>

        <div className="cart-item__qty" role="group" aria-label={`Cantidad de ${item.titulo}`}>
          <button
            type="button"
            className="cart-item__qty-btn"
            onClick={() => decreaseQty(item.id)}
            aria-label="Quitar una unidad"
          >
            −
          </button>
          <span className="cart-item__qty-value">{item.qty}</span>
          <button
            type="button"
            className="cart-item__qty-btn"
            onClick={() => increaseQty(item.id)}
            aria-label="Añadir una unidad"
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-item__actions">
        {!compact && (
          <div className="cart-item__subtotal">{formatPrice(item.precio * item.qty)}</div>
        )}
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => removeFromCart(item.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default CartItem;
