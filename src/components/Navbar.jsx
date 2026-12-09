import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">ShopSphere</Link>
        <nav>
          <NavLink to="/" end>Products</NavLink>
          <NavLink to="/cart" className="cart-link">
            Cart <span className="badge" aria-label={`${count} items in cart`}>{count}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}