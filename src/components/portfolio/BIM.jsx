import React, { useState, useEffect } from "react";
import "./Portfolio.css";

const images = [
  "/bim1.jpg",
  "/bim2.jpeg",
  "/bim3.png",
  "/bim4.png",
];

const Portfolio = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % images.length);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  // Optional: arrow key navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowLeft") showPrev(e);
      if (e.key === "ArrowRight") showNext(e);
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <section className="portfolio-section" id="bim-portfolio">
      <h2>BIM Modeling</h2>
      <div className="gallery">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Render ${index + 1}`}
            onClick={() => setSelectedIndex(index)}
            className="gallery-image"
          />
        ))}
      </div>

      {selectedIndex !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="nav-button left" onClick={showPrev}>
            ‹
          </button>
          <img src={images[selectedIndex]} alt="Enlarged view" />
          <button className="nav-button right" onClick={showNext}>
            ›
          </button>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
