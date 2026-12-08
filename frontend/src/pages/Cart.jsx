import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import { formatPrice, PLACEHOLDER } from "../api";
import "./Cart.css";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, total } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/" className="back">← Continue shopping</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Your cart</h1>
      <div className="cart-list">
        {items.map((item) => (
          <div className="cart-row" key={item.id}>
            <img
              src={`/images/${item.image}`}
              alt={item.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = PLACEHOLDER;
              }}
            />
            <div className="cart-info">
              <h3>{item.name}</h3>
              <p className="card-unit">{item.unit}</p>
              <p>{formatPrice(item.price)}</p>
            </div>
            <div className="qty-row">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <p className="cart-sub">{formatPrice(Number(item.price) * item.quantity)}</p>
            <button className="remove" onClick={() => removeFromCart(item.id)}>✕</button>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <h2>Total: {formatPrice(total)}</h2>
        <Link to="/checkout" className="btn">Proceed to checkout</Link>
      </div>
    </div>
  );
}