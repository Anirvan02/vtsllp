import React, { useState, useEffect } from "react";
import "./Home.css";

const Home = () => {
  const images = ["/house1.jpg", "/house2.jpg", "/house3.jpg", "/house4.jpg", "/house5.jpg", "/house6.jpg", "/house7.jpg", "/house8.jpg", "/house9.jpg"];
  const [current, setCurrent] = useState(0);

  const changeSlide = (nextIndex) => {
    setCurrent(nextIndex);
  };

  const nextSlide = () => {
    const next = (current + 1) % images.length;
    changeSlide(next);
  };

  const prevSlide = () => {
    const prev = (current - 1 + images.length) % images.length;
    changeSlide(prev);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <main className="container" id="home">
      <section className="left-content">
        <h2>WELCOME TO VTS LLP</h2>
        <h1>
          Discover Your Dream <span className="highlight">Home</span>
        </h1>
        <p>
          Where the future of architecture intertwines with sustainability to
          create transformative spaces. We are pioneers in crafting environments
          that enhance human interactions and respect our planet.
        </p>
        <a href="#services" className="btn">
          Get Started →
        </a>
      </section>

      <section className="right-carousel">
        <button className="carousel-btn left" onClick={prevSlide}>
          ❮
        </button>
        <div className="carousel-slider" style={{ transform: `translateX(-${current * 100}%)` }}>
          {images.map((img, index) => (
            <img src={img} alt={`House ${index + 1}`} key={index} />
          ))}
        </div>
        <button className="carousel-btn right" onClick={nextSlide}>
          ❯
        </button>
      </section>
    </main>
  );
};

export default Home;
