import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchJSON, formatPrice, PLACEHOLDER } from "../api";
import { useCart } from "../CartContext";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJSON(`/products/${id}/`)
      .then(setProduct)
      .catch(() => setError("Product not found."));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!product) return <p>Loading...</p>;

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div>
      <Link to="/" className="back">← Back to shop</Link>
      <div className="detail">
        <img
          src={`/images/${product.image}`}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = PLACEHOLDER;
          }}
        />
        <div className="detail-info">
          <span className="card-category">{product.category_name}</span>
          <h1>{product.name}</h1>
          <p className="card-unit">{product.unit}</p>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-desc">{product.description}</p>

          {product.stock > 0 ? (
            <>
              <p className="stock">{product.stock} in stock</p>
              <div className="qty-row">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
              </div>
              <button className="btn" onClick={handleAdd}>
                {added ? "Added ✓" : "Add to cart"}
              </button>
            </>
          ) : (
            <p className="out">Out of stock</p>
          )}
        </div>
      </div>
    </div>
  );
}
