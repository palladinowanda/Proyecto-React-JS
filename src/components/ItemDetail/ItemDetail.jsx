import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./ItemDetail.css";

export const ItemDetail = ({ item }) => {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const imageSrc = item.image || item.imageUrl;
  const priceNumber = Number(item.price) || 0;

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddToCart = () => {
    addItem(item, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="product-detail-layout">
      <div className="product-detail-media">
        <img src={imageSrc} alt={item.name} />
      </div>

      <div className="product-detail-info">
        <nav className="detail-breadcrumb">
          <Link to="/">Inicio</Link>
          <span>&gt;</span>
          {item.category && (
            <>
              <Link to={`/category/${item.category}`}>
                {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
              </Link>
              <span>&gt;</span>
            </>
          )}
          <span className="breadcrumb-current">{item.name}</span>
        </nav>

        <h2 className="detail-title">{item.name}</h2>

        <div className="detail-pricing">
          <p className="detail-main-price">
            ${priceNumber.toLocaleString("es-AR")}
          </p>
        </div>

        <div className="detail-purchase-controls">
          <div className="quantity-selector">
            <button
              type="button"
              onClick={handleDecrease}
              aria-label="Restar unidad"
            >
              &lt;
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={handleIncrease}
              aria-label="Sumar unidad"
            >
              &gt;
            </button>
          </div>

          <button
            type="button"
            className="btn-add-cart-red"
            onClick={handleAddToCart}
          >
            {added ? "¡AGREGADO AL CARRITO!" : "AGREGAR AL CARRITO"}
          </button>
        </div>

        <div className="detail-description-block">
          <h3>Descripción</h3>
          <p>{item.description}</p>
        </div>
      </div>
    </div>
  );
};