const WHATSAPP_LINK = "https://wa.me/254719677928";

export default function FloatingButtons() {
  return (
    <div className="floating">
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        className="float-whatsapp"
      >
        💬 Order via WhatsApp
      </a>
    </div>
  );
}