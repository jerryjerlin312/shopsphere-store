import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useCart } from "../context/CartContext";
import { Loader, ErrorMessage } from "../components/Status";
import { API, money } from "../utils";

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(`${API}/products/${id}`);
  const { addToCart } = useCart();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  // The API returns an empty response for ids that do not exist
  if (!product || !product.id) {
    return (
      <div className="status">
        <p>We could not find that product.</p>
        <Link to="/" className="btn">Back to products</Link>
      </div>
    );
  }

  return (
    <article className="details">
      <img src={product.image} alt={product.title} />
      <div>
        <Link to="/" className="back">← Back to products</Link>
        <h1>{product.title}</h1>
        <p className="meta">{product.category}</p>
        <p className="rating">★ {product.rating.rate} <span>({product.rating.count} reviews)</span></p>
        <p className="price big">{money(product.price)}</p>
        <p>{product.description}</p>
        <button className="btn" onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </article>
  );
}