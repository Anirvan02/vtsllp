import React, { useState, useEffect } from "react";
import "./Portfolio.css";

const images = [
  "/exterior1.jpg",
  "/exterior11.jpg",
  "/exterior2.jpg",
  "/exterior3.jpg",
  "/exterior4.jpg",
  "/exterior5.jpg",
  "/exterior10.jpg",
  "/exterior6.jpg",
  "/exterior7.jpg",
  "/exterior8.jpg",
  "/exterior12.jpg",
  "/exterior9.jpg",
  "/exterior13.jpg",
  "/exterior14.jpg",
  "/exterior15.jpg",
  "/exterior16.jpg",
  "/exterior17.jpg",
  "/exterior18.jpg",
  "/exterior19.jpg",
  "/exterior20.jpg",
  "/exterior21.jpg",
  "/exterior22.jpg",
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
    <section className="portfolio-section" id="3d-exterior-portfolio">
      <h2>3D Exterior Rendering</h2>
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