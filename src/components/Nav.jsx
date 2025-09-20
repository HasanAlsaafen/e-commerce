import { CiShoppingCart } from "react-icons/ci";
import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="nav">
      <header>
        <h1>E-commerce</h1>
      </header>

      <ul>
        <li className="nav-link">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
            style={{ textDecoration: "none", color: "white" }}
          >
            Home
          </NavLink>
        </li>
        <li className="nav-link">
          <NavLink
            to="/products"
            className={({ isActive }) => (isActive ? "active" : "")}
            style={{ textDecoration: "none", color: "white" }}
          >
            Products
          </NavLink>
        </li>
      </ul>

      <div className="cart-section">
        <CiShoppingCart className="cart" />
        <div className="cart-size"></div>
      </div>
    </nav>
  );
}
