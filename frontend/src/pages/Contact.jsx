const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d63830.09778971144!2d34.5339718!3d0.8482216!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1781e3a944ec21ed%3A0x8b5ccf7f0c04637c!2sKABUKWO%20S.A%20PRIMARY!5e0!3m2!1sen!2ske!4v1796643683079!5m2!1sen!2ske";

const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Kabukwo+Primary+School";

const LANDMARK = "Next to Kabukwo Primary School";

export default function Contact() {
  return (
    <div>
      <h1 className="page-title">Contact us</h1>
      <p className="page-sub">We are happy to help with orders, advice and deliveries.</p>

      <div className="contact-grid">
        <div className="info-card">
          <h3>📞 Call us</h3>
          <p><a href="tel:+254719677928">+254 719 677 928</a></p>
        </div>

        <div className="info-card">
          <h3>💬 WhatsApp</h3>
          <p><a href="https://wa.me/254719677928" target="_blank" rel="noreferrer">Chat with us</a></p>
        </div>

        <div className="info-card">
          <h3>✉️ Email</h3>
          <p><a href="mailto:digital@agrovetshop.co.ke">digital@agrovetshop.co.ke</a></p>
        </div>

        <div className="info-card">
          <h3>📍 Visit us</h3>
          <p>{LANDMARK}</p>
          <p>Kopsiro SubCounty</p>
        </div>

        <div className="info-card">
          <h3>🕒 Opening hours</h3>
          <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
          <p>Saturday: 8:00 AM - 5:00 PM</p>
          <p>Sunday: Closed</p>
        </div>

        <div className="info-card">
          <h3>🏍️ Delivery</h3>
          <p>About an hour in Kopsiro SubCounty.</p>
          <p>Payment on delivery.</p>
        </div>
      </div>

      {/* ===== MAP BOX: this is the part you were looking for ===== */}
      <div className="map-box">
        <iframe
          title="Our location"
          src={MAP_EMBED}
          width="100%"
          height="380"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div className="map-fallback">
        <p>📍 {LANDMARK}</p>
        <a className="btn" href={MAP_LINK} target="_blank" rel="noreferrer">
          Open in Google Maps for directions
        </a>
      </div>
    </div>
  );
}