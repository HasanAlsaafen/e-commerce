import { CiShoppingCart } from "react-icons/ci";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import { myCart } from "../contexts/ProductContexts";
import { useContext } from "react";
export default function Nav() {
  const cart = useContext(myCart);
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
        <Link to="/cart">
          <CiShoppingCart className="cart" />
        </Link>
        {cart.length > 0 && <div className="cart-size"></div>}
      </div>
    </nav>
  );
}
