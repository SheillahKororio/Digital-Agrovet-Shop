import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import { useAuth } from "../AuthContext";
import { postJSON, formatPrice, errorText } from "../api";
import "./Checkout.css";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user, logout } = useAuth();
  const [form, setForm] = useState({
    customer_name: user?.name || "",
    phone: user?.phone || "",
    location: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const order = await postJSON("/orders/", {
        ...form,
        items: items.map((i) => ({ product: i.id, quantity: i.quantity })),
      });
      setOrderId(order.id);
      clearCart();
    } catch (err) {
      if (err?.detail && String(err.detail).toLowerCase().includes("token")) {
        logout();
        setError("Your session expired. Please log in again.");
      } else {
        setError(errorText(err));
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <div className="success">
        <h1>Thank you! 🎉</h1>
        <p>Your order <strong>#{orderId}</strong> has been received.</p>
        <p>We will call you to confirm delivery.</p>
        <Link to="/my-orders" className="btn">View my orders</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div>
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <Link to="/" className="back">← Back to shop</Link>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="success">
        <h1>Please log in to place your order</h1>
        <p>Your cart is saved. Log in or create an account to continue.</p>
        <Link to="/login" state={{ from: "/checkout" }} className="btn">
          Log in / Register
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Checkout</h1>
      <div className="checkout">
        <form onSubmit={handleSubmit} className="checkout-form">
          <label>
            Full name
            <input name="customer_name" value={form.customer_name} onChange={handleChange} required />
          </label>
          <label>
            Phone number
            <input name="phone" value={form.phone} onChange={handleChange} required />
          </label>
          <label>
            Delivery location
            <input name="location" value={form.location} onChange={handleChange} placeholder="Town / village / landmark" required />
          </label>
          <label>
            Special requests (optional)
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={3}
              placeholder="e.g. deliver after 4pm, call before arriving"
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? "Placing order..." : "Place order"}
          </button>
        </form>

        <div className="summary">
          <h3>Order summary</h3>
          {items.map((i) => (
            <div className="summary-row" key={i.id}>
              <span>{i.quantity} × {i.name}</span>
              <span>{formatPrice(Number(i.price) * i.quantity)}</span>
            </div>
          ))}
          <div className="summary-row total-row">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className="note">Payment on delivery.</p>
        </div>
      </div>
    </div>
  );
}