import ImageSlider from "../components/ImageSlider";

const milestones = [
  {
    title: "Our beginning",
    text: "Digital Agrovet Shop was established with a vision of making quality agricultural products easily accessible to farmers. We started with a passion for supporting agriculture by providing reliable farm inputs, quality products and convenient shopping solutions.",
  },
  {
    title: "Growing with farmers",
    text: "As we grew, so did our commitment to farmers. We expanded our product range to include livestock feeds, poultry feeds, farm tools, irrigation equipment, seeds and other essential agricultural supplies. Our goal has always been to serve farmers with products that support productivity and sustainable farming.",
  },
  {
    title: "Today, online",
    text: "Today, Digital Agrovet Shop brings agricultural shopping closer to farmers through our online platform. Customers can conveniently browse products, place orders online and enjoy motorbike delivery within approximately an hour across Kopsiro SubCounty, making farm shopping easier, faster and more convenient.",
  },
];

const pictures = [
  { src: "history-1.jpg", caption: "Our first shop" },
  { src: "history-2.jpg", caption: "Serving our farmers" },
  { src: "history-3.jpg", caption: "Delivery to your farm" },
];

export default function History() {
  return (
    <div>
      <h1 className="page-title">Our history</h1>
      <p className="page-sub">How Digital Agrovet Shop began and where we are going.</p>

      <div className="history-grid">
        <div className="history-cards">
          {milestones.map((m) => (
            <div className="info-card" key={m.title}>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>

        <ImageSlider images={pictures} />
      </div>
    </div>
  );
}