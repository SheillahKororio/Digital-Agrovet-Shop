import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchJSON, formatPrice } from "../api";
import { useAuth } from "../AuthContext";
import "./Auth.css";

export default function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    fetchJSON("/my-orders/")
      .then(setOrders)
      .catch(() => setError("Could not load your orders."))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div>
        <h1>My orders</h1>
        <p>Please <Link to="/login" state={{ from: "/my-orders" }} className="back">log in</Link> to see your orders.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>My orders</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && orders.length === 0 && <p>You have no orders yet.</p>}

      {orders.map((o) => (
        <div className="order-card" key={o.id}>
          <div className="order-head">
            <strong>Order #{o.id}</strong>
            <span className={`status ${o.status}`}>{o.status}</span>
          </div>
          <p className="card-unit">
            {new Date(o.created_at).toLocaleDateString()} · {o.location}
          </p>
          {o.items.map((i, idx) => (
            <div className="summary-row" key={idx}>
              <span>{i.quantity} × {i.product_name}</span>
              <span>{formatPrice(Number(i.price) * i.quantity)}</span>
            </div>
          ))}
          {o.notes && <p className="note">Note: {o.notes}</p>}
          <p><strong>Total: {formatPrice(o.total)}</strong></p>
        </div>
      ))}
    </div>
  );
}