import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../utils";

export default function Cart() {
  const { items, increase, decrease, removeItem, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="status">
        <h1>Your cart is empty</h1>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn">Continue shopping</Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Your cart</h1>
      <ul className="cart-list">
        {items.map(({ id, title, price, image, qty }) => (
          <li key={id} className="cart-item">
            <img src={image} alt={title} />
            <div className="cart-info">
              <Link to={`/product/${id}`}>{title}</Link>
              <p>{money(price)} each</p>
            </div>
            <div className="qty">
              <button onClick={() => decrease(id)} aria-label={`Decrease quantity of ${title}`}>−</button>
              <span>{qty}</span>
              <button onClick={() => increase(id)} aria-label={`Increase quantity of ${title}`}>+</button>
            </div>
            <p className="item-total">{money(price * qty)}</p>
            <button className="remove" onClick={() => removeItem(id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="summary">
        <p>Grand total: <strong>{money(total)}</strong></p>
        <Link to="/" className="btn btn-outline">Continue shopping</Link>
      </div>
    </section>
  );
}