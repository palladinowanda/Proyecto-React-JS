import { useCart } from "../../context/CartContext";

export const CartItem = ({ item }) => {
  const { removeItem, updateQuantity } = useCart();
  const quantity = item.quantity || 1;
  const unitPrice = Number(item.price) || 0;
  const subtotal = unitPrice * quantity;
  const imageSrc = item.image || item.imageUrl;

  return (
    <article className="cart-row">
      <img
        src={imageSrc}
        alt={item.name}
        className="cart-row-img"
      />

      <div className="cart-row-details">
        {item.category && (
          <span className="cart-row-category">{item.category}</span>
        )}
        <h3 className="cart-row-title">{item.name}</h3>
        <span className="cart-row-unit-price">
          Precio unitario: ${unitPrice.toLocaleString("es-AR")}
        </span>
      </div>

      <div className="cart-row-qty">
        <span>Unidades</span>
        <div className="cart-qty-controls">
          <button
            type="button"
            onClick={() => updateQuantity(item.id, quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Restar unidad"
          >
            -
          </button>
          <strong>{quantity}</strong>
          <button
            type="button"
            onClick={() => updateQuantity(item.id, quantity + 1)}
            aria-label="Sumar unidad"
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-row-subtotal">
        <span>Subtotal</span>
        <strong>${subtotal.toLocaleString("es-AR")}</strong>
      </div>

      <button
        type="button"
        className="btn-cart-remove"
        onClick={() => removeItem(item.id)}
      >
        Eliminar
      </button>
    </article>
  );
};