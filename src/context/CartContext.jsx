import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const addItem = (item, quantity = 1) => {
    setCart((prev) => {
      const exists = prev.some((element) => element.id === item.id);
      if (exists) {
        return prev.map((element) =>
          element.id === item.id
            ? { ...element, quantity: (element.quantity || 1) + quantity }
            : element
        );
      }
      return [...prev, { ...item, quantity }];
    });

    alert(
      quantity > 1
        ? `Se agregaron ${quantity} unidades al carrito 🎉`
        : "Producto agregado al carrito 🎉"
    );
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prev) =>
      prev.map((element) =>
        element.id === id ? { ...element, quantity: newQuantity } : element
      )
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((element) => element.id !== id));
    alert("Producto eliminado ✅");
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalItems = () => {
    return cart.reduce((acc, element) => acc + (element.quantity || 1), 0);
  };

  const getCartTotal = () => {
    return cart.reduce(
      (acc, element) => acc + Number(element.price) * (element.quantity || 1),
      0
    );
  };

  const checkout = () => {
    alert("Su compra ha sido realizada 🎉");
    clearCart();
    navigate("/");
  };

  const values = {
    cart,
    addItem,
    updateQuantity,
    clearCart,
    removeItem,
    getCartTotal,
    getTotalItems,
    checkout,
  };

  return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};