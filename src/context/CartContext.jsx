import { useCallback, useMemo } from "react";
import { CartContext } from "./CartContextObject";
import useLocalStorage from "../hooks/useLocalStorage";

function CartProvider({ children }) {
  // El carrito se guarda en localStorage con la clave "relatos-cart"
  const [cartItems, setCartItems] = useLocalStorage("relatos-cart", []);

  const addToCart = useCallback((book) => {
    setCartItems((prev) => {
      const found = prev.find((i) => i.id === book.id);

      if (found) {
        return prev.map((i) =>
          i.id === book.id ? { ...i, qty: i.qty + 1 } : i
        );
      }

      return [
        ...prev,
        {
          id: book.id,
          titulo: book.titulo,
          precio: book.precio,
          cover: book.cover,
          qty: 1,
        },
      ];
    });
  }, [setCartItems]);

  const removeFromCart = useCallback((bookId) => {
    setCartItems((prev) => prev.filter((i) => i.id !== bookId));
  }, [setCartItems]);

  // Suma una unidad a un libro que ya está en el carrito.
  const increaseQty = useCallback((bookId) => {
    setCartItems((prev) =>
      prev.map((i) => (i.id === bookId ? { ...i, qty: i.qty + 1 } : i))
    );
  }, [setCartItems]);

  // Resta una unidad; si llega a 0, el libro sale del carrito.
  const decreaseQty = useCallback((bookId) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.id === bookId ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  }, [setCartItems]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.qty, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.precio * item.qty, 0);
  }, [cartItems]);

  const value = useMemo(() => {
    return {
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      clearCart,
    };
  }, [cartItems, cartCount, cartTotal, addToCart, removeFromCart, increaseQty, decreaseQty, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
