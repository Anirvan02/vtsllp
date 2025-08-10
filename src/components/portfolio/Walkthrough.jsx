
import React, { useState } from "react";
import "./Portfolio.css";

const images = [
  "/portfolio/render1.jpg",
  "/portfolio/render2.jpg",
  "/portfolio/render3.jpg",
  "/portfolio/render4.jpg",
  "/portfolio/render5.jpg",
];

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="portfolio-section" id="walkthrough-portfolio">
      <h2>Walkthrough Portfolio</h2>
      <div className="gallery">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Render ${index + 1}`}
            onClick={() => setSelectedImage(src)}
            className="gallery-image"
          />
        ))}
      </div>

      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Enlarged view" />
        </div>
      )}
    </section>
  );
};

export default Portfolio;
