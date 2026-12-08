import { useEffect, useState } from "react";

const slides = [
  {
    title: "Quality seeds for a better harvest",
    text: "Maize, vegetable and other seeds for every season.",
    image: "slide-seeds.jpg",
  },
  {
    title: "Feed your animals right",
    text: "Dairy meal, layers mash and veterinary care in one place.",
    image: "slide-feeds.jpg",
  },
  {
    title: "Tools and irrigation made easy",
    text: "Sprayers, drip kits, pipes and protective gear.",
    image: "slide-tools.jpg",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () => setIndex((index - 1 + slides.length) % slides.length);
  const next = () => setIndex((index + 1) % slides.length);

  return (
    <section
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.title}
          className={i === index ? "slide active" : "slide"}
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(/images/${s.image}), linear-gradient(135deg, #2e7d32, #66bb6a)`,
          }}
        >
          <div className="slide-text">
            <h1>{s.title}</h1>
            <p>{s.text}</p>
          </div>
        </div>
      ))}

      <button className="arrow left" onClick={prev} aria-label="Previous slide">‹</button>
      <button className="arrow right" onClick={next} aria-label="Next slide">›</button>

      <div className="dots">
        {slides.map((s, i) => (
          <button
            key={s.title}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}