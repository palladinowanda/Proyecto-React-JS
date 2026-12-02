import { Link, useParams } from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = () => {
  const { id } = useParams();

  return (
    <section className="success-page">
      <div className="success-icon">✓</div>

      <h2>Producto cargado con éxito</h2>

      <div className="success-id-box">
        <span>ID de producto:</span>
        <code>{id}</code>
      </div>

      <p className="success-subtext">
        El disco ya está disponible en el catálogo de Fire Music.
      </p>

      <div className="success-actions">
        <Link className="btn btn-primary-red" to="/admin/products/new">
          Cargar otro producto
        </Link>
        <Link className="btn btn-secondary-dark" to="/admin">
          Volver al panel
        </Link>
      </div>
    </section>
  );
};