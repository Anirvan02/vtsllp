import React from "react";
import "./Services.css";

const servicesData = [
  {
    title: "3D Exterior Rendering",
    image: "/exterior.jpg",
    description: `We create high-quality 3D exterior renders that showcase architectural facades, landscapes, lighting, and materials with photorealistic detail. Our exterior renderings help clients visualize how buildings will appear in real-world settings, ideal for presentations, planning approvals, and promotional materials.`,
    link: "#3d-exterior-portfolio",
  },
  {
    title: "3D Interior Rendering",
    image: "/interior.jpg",
    description: `Our 3D interior rendering services bring your indoor spaces to life by accurately depicting furniture, lighting, textures, and spatial layout. These renders are perfect for showcasing design concepts to clients, interior designers, and stakeholders before project execution.`,
    link: "#3d-interior-portfolio",
  },
  {
    title: "3D Walkthrough Animation",
    image: "/walkthrough.jpg",
    description: `Our 3D walkthrough animations offer an immersive journey through your project — showcasing spatial flow, lighting, textures, and layout in a dynamic way. These animations are ideal for real estate developers, architects, and interior designers who want to provide clients with a realistic, cinematic experience of their future space.`,
    link: "#walkthrough-portfolio",
  },
  {
    title: "360 VR",
    image: "/vr.jpg",
    description: `Step into your unbuilt spaces with our 360° Virtual Reality experiences. We create panoramic visualizations that let clients explore interiors and exteriors interactively using VR headsets or web-based viewers. This service enhances client engagement, facilitates remote decision-making, and adds an innovative edge to presentations.`,
    link: "#vr-portfolio",
  },
  {
    title: "2D & 3D Floor Plans",
    image: "/floorplan.jpg",
    description: `We deliver detailed 2D and 3D floor plans that clearly communicate the functional layout and flow of your project. From dimensioned architectural drawings to visually rich 3D layouts with textures and furniture, our plans support both technical documentation and marketing efforts for real estate listings and architectural submissions.`,
    link: "#floorplans-portfolio",
  },
  {
    title: "Architectural Design / BIM Modeling",
    image: "/bim.jpg",
    description: `Our team specializes in BIM (Building Information Modeling) using tools like Revit to support all phases of architectural design. We create coordinated and clash-free models, tailored to meet regional standards across India and the US. Our BIM services ensure better project visualization, accurate documentation, and improved collaboration among architects, engineers, and contractors.`,
    link: "#bim-portfolio",
  },
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="services-heading">
        <h3>Our Services</h3>
      </div>

      <div className="services-wrapper">
        {servicesData.map((item, index) => (
          <div
            key={index}
            className={`service-item ${index % 2 === 0 ? "normal" : "reverse"}`}
          >
            <div className="service-image">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="service-text">
              <h4>{item.title}</h4>
              <p>
                {item.description}{" "}
                <a href={item.link} className="see-more-link">
                  See more →
                </a>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
