import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getProductById,
  updateProduct,
} from "../../../services/productsService";
import "./ProductFormContainer.css";

export const ProductFormContainerEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "metalcore",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    getProductById(id)
      .then((product) => {
        if (product) {
          setFormData({
            name: product.name || "",
            price: product.price || "",
            category: product.category || "metalcore",
            description: product.description || "",
            image: product.image || product.imageUrl || "",
          });
        }
      })
      .catch((err) => {
        console.error("Error al cargar producto:", err);
        toast.error("No se pudo cargar el producto");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const productPayload = {
      name: formData.name.trim(),
      price: Number(formData.price),
      category: formData.category.toLowerCase(),
      description: formData.description.trim(),
      image: formData.image.trim(),
    };

    try {
      await updateProduct(id, productPayload);
      toast.success("Cambios guardados correctamente");
      navigate("/admin");
    } catch (error) {
      toast.error("Ocurrió un error al actualizar el producto");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <p style={{ textAlign: "center", color: "#ffffff", marginTop: "3rem" }}>
        Cargando producto...
      </p>
    );
  }

  return (
    <section className="product-form-container">
      <h2>Editar producto</h2>

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="name">Nombre del álbum y banda</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Precio ($)</label>
          <input
            id="price"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Categoría</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="electronicore">Electronicore</option>
            <option value="groove metal">Groove Metal</option>
            <option value="hard rock">Hard Rock</option>
            <option value="metal alternativo">Metal Alternativo</option>
            <option value="metalcore">Metalcore</option>
            <option value="rock alternativo">Rock Alternativo</option>
            <option value="thrash metal">Thrash Metal</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="image">URL de la imagen</label>
          <input
            id="image"
            name="image"
            type="text"
            value={formData.image}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit" disabled={saving}>
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/admin")}
          >
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
};