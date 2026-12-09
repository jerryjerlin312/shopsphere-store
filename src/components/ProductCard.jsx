import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { money } from "../utils";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, image, rating } = product;

  return (
    <article className="card">
      <Link to={`/product/${id}`} className="card-link">
        <img src={image} alt={title} loading="lazy" />
        <h3>{title}</h3>
      </Link>
      <p className="rating">★ {rating.rate} <span>({rating.count})</span></p>
      <p className="price">{money(price)}</p>
      <button className="btn" onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  );
}