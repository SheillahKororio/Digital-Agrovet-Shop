import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { useAuth } from "../AuthContext";
import "./Style.css";

export default function Layout() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [aboutOpen, setAboutOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <a href="mailto:digital@agrovetshop.co.ke">digital@agrovetshop.co.ke</a>
          <a href="tel:+254719677928" className="topbar-phone">📞 +254 719 677 928</a>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            <img
              src="/images/logos.png"
              alt="Digital Agrovet Shop logo"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <span>Digital Agrovet Shop</span>
          </Link>

          <nav>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>

            <div
              className="dropdown"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button
                type="button"
                className="dropdown-btn"
                onClick={() => setAboutOpen(!aboutOpen)}
              >
                About ▾
              </button>
              {aboutOpen && (
                <div className="dropdown-menu">
                  <Link to="/history" onClick={() => setAboutOpen(false)}>History</Link>
                  <Link to="/contact" onClick={() => setAboutOpen(false)}>Contact</Link>
                </div>
              )}
            </div>

            <Link to="/cart">Cart ({count})</Link>
            {user ? (
              <>
                <Link to="/my-orders">My orders</Link>
                <button className="linklike" onClick={handleLogout}>
                  Logout ({user.name.split(" ")[0]})
                </button>
              </>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </nav>
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
       <div className="container footer-grid">
          <div>
            <h4>Digital Agrovet Shop</h4>
            <p>Quality farm inputs, delivered to your farm.</p>
          </div>

          <div>
          <h4>Quick links</h4>
          <p><Link to="/">Shop</Link></p>
          <p><Link to="/history">History</Link></p>
          <p><Link to="/contact">Contact</Link></p>
          </div>

          <div>
          <h4>Need help?</h4>
          <p>📞 <a href="tel:+254719677928">+254 719 677 928</a></p>
          <p>🏍️ Delivery in about an hour</p>
          <p><Link to="/contact" className="footer-more">View details →</Link></p>
          </div>
        </div>

        <div className="container footer-bottom">
         © {new Date().getFullYear()} Digital Agrovet Shop
       </div>
      </footer>
    </>
  );
}