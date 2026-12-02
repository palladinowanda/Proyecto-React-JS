import { Link } from "react-router-dom";
import "./Nav.css";
import { useCart } from "../../context/CartContext";

export const Nav = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav>
      <ul className="nav-list">
        <li>
          <Link to={"/"}>Inicio</Link>
        </li>

        <li className="dropdown">
          <span className="dropdown-trigger">Categorías ▾</span>
          <ul className="dropdown-menu">
            <li>
              <Link to={"/category/electronicore"}>Electronicore</Link>
            </li>
            <li>
              <Link to={"/category/groove metal"}>Groove Metal</Link>
            </li>
            <li>
              <Link to={"/category/hard rock"}>Hard Rock</Link>
            </li>
            <li>
              <Link to={"/category/metal alternativo"}>Metal Alternativo</Link>
            </li>
            <li>
              <Link to={"/category/metalcore"}>Metalcore</Link>
            </li>
            <li>
              <Link to={"/category/rock alternativo"}>Rock Alternativo</Link>
            </li>
            <li>
              <Link to={"/category/thrash metal"}>Thrash Metal</Link>
            </li>
          </ul>
        </li>

        <li>
          <Link to={"/cart"}>
            Carrito
            {totalItems > 0 && <span className="incart">{totalItems}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
};