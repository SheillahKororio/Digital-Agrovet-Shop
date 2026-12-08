import { Link } from "react-router-dom";
import { formatPrice, PLACEHOLDER } from "../api";

export default function ProductCard({ product }) {
  const handleImageError = (e) => {
    e.currentTarget.onerror = null; // stop a loop if the placeholder fails
    e.currentTarget.src = PLACEHOLDER;
  };

  return (
    <Link to={`/product/${product.id}`} className="card">
      <img
        src={`/images/${product.image}`}
        alt={product.name}
        onError={handleImageError}
      />
      <div className="card-body">
        <span className="card-category">{product.category_name}</span>
        <h3>{product.name}</h3>
        <p className="card-unit">{product.unit}</p>
        <p className="card-price">{formatPrice(product.price)}</p>
        {product.stock === 0 && <p className="out">Out of stock</p>}
      </div>
    </Link>
  );
}