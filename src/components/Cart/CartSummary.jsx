import { useCart } from "../../context/CartContext";

export const CartSummary = () => {
  const { getCartTotal, checkout } = useCart();

  const total = getCartTotal();

  return (
    <div className="cart-summary">
      <p className="cart-total-text">
        TOTAL A PAGAR: <strong>${total.toLocaleString("es-AR")}</strong>
      </p>
      <button className="btn bg-success primary btn-checkout" onClick={checkout}>
        FINALIZAR COMPRA
      </button>
    </div>
  );
};