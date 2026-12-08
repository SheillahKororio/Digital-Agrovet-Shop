import { useEffect, useState } from "react";

export default function ImageSlider({ images }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="img-slider">
      {images.map((img, i) => (
        <div
          key={img.src}
          className={i === index ? "img-slide active" : "img-slide"}
          style={{
            backgroundImage: `url(/images/${img.src}), linear-gradient(135deg, #2e7d32, #66bb6a)`,
          }}
        >
          <span className="img-caption">{img.caption}</span>
        </div>
      ))}

      <div className="img-dots">
        {images.map((img, i) => (
          <button
            key={img.src}
            className={i === index ? "img-dot active" : "img-dot"}
            onClick={() => setIndex(i)}
            aria-label={`Show picture ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}