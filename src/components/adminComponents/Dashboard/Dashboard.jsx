import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./Dashboard.css";
import { useAuth } from "../../../context/AuthContext";
import { deleteProduct, getProducts } from "../../../services/productsService";

export const Dashboard = () => {
  const { logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error cargando productos en dashboard:", error);
      toast.error("Error al cargar el catálogo");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(`¿Seguro que querés eliminar "${name}"?`);
    if (!confirmed) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((item) => item.id !== id));
      toast.success(`"${name}" fue eliminado`);
    } catch (error) {
      toast.error("No se pudo eliminar el producto");
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Panel de administración</h2>

        <div className="header-actions">
          <Link className="btn btn-secondary" to="/">
            Volver a la tienda
          </Link>
          <button className="btn bg-delete primary" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="dashboard-actions">
        <h3>Acciones rápidas</h3>
        <div className="actions-grid">
          <Link to="/admin/products/new" className="action-card">
            <span className="action-icon">+</span>
            <span>Cargar nuevo producto</span>
          </Link>
        </div>
      </section>

      <section className="dashboard-products">
        <h3>Productos cargados en Firebase ({products.length})</h3>

        {loading ? (
          <p className="dashboard-empty">Cargando catálogo...</p>
        ) : products.length === 0 ? (
          <p className="dashboard-empty">No hay productos cargados todavía.</p>
        ) : (
          <div className="admin-products-list">
            {products.map((prod) => (
              <div key={prod.id} className="admin-product-row">
                <img
                  src={prod.image || prod.imageUrl}
                  alt={prod.name}
                  className="admin-product-thumb"
                />

                <div className="admin-product-info">
                  <span className="admin-product-category">{prod.category}</span>
                  <h4>{prod.name}</h4>
                  <p>${Number(prod.price).toLocaleString("es-AR")}</p>
                </div>

                <div className="admin-product-actions">
                  <Link
                    to={`/admin/products/edit/${prod.id}`}
                    className="btn-admin-edit"
                  >
                    Editar
                  </Link>
                  <button
                    type="button"
                    className="btn-admin-delete"
                    onClick={() => handleDelete(prod.id, prod.name)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};