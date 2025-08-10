import React, { useState, useEffect } from "react";
import "./Portfolio.css";

const images = [
  "/interior1.jpg",
  "/interior2.jpg",
  "/interior3.jpg",
  "/interior4.jpg",
  "/interior11.jpg",
  "/interior5.jpg",
  "/interior6.jpg",
  "/interior7.jpg",
  "/interior8.jpg",
  "/interior9.jpg",
  "/interior10.jpg",
  "/interior13.jpg",
  "/interior12.jpg",
  "/interior14.jpg",
  "/interior15.jpg",
  "/interior16.jpg",
  "/interior17.jpg",
  "/interior18.jpg",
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
    <section className="portfolio-section" id="3d-interior-portfolio">
      <h2>3D Interior Rendering</h2>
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
