import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-left">
        {[
          { img: "/mayur.jpg", name: "Mayur Deshmukh", role: "CEO, Founder" },
          { img: "/dummy.jpg", name: "Sam P", role: "Industry Lead Manager" },
          { img: "/raja.jpg", name: "Raja Sarkar", role: "Marketing Head" },
          { img: "/dummy.jpg", name: "XXXXXXXXXX", role: "Cold Calling Manager" },
        ].map((member, idx) => (
          <div className="team-member" key={idx}>
            <img src={member.img} alt={member.name} />
            <h4>{member.name}</h4>
            <p>{member.role}</p>
          </div>
        ))}
      </div>

      <div className="about-right">
        <h2>The Story</h2>
        <p>
          Visual Triangle Studio (VTS), a Pune-based team specializing in
          architectural and interior 3D visualization with extensive experience
          in US and Indian projects, our expertise in Revit, Sketch-Up, 3Ds Max,
          V-ray, Corona and Photoshop. With a deep understanding of local
          building codes and project experience in both India and the USA, we
          are well equipped to deliver high-quality solutions that cater to the
          needs of different markets. Our experience spans across diverse
          projects for small and mid-sized firms.
        </p>
        <p>
          We are open to collaborating with organizations that seek innovative
          ways to realize their design ideas. Whether it's for architectural,
          interior, or 3D visualization needs, we work closely with our clients
          to create dynamic and impactful solutions.
        </p>
        <p>
          Our versatility, technical expertise, and passion for design set us
          apart. We pride ourselves on producing high-end realistic renderings
          that bring your projects to life. From concepts to execution, we
          ensure a seamless and creative process.
        </p>
        <p>
          Please view our portfolio at <a href="https://www.godaddy.com/forsale/trianglestudio.com?utm_source=TDFS_BINNS2&utm_medium=parkedpages&utm_campaign=x_corp_tdfs-binns2_base&traffic_type=TDFS_BINNS2&traffic_id=binns2&">www.trianglestudio.com</a><br />
          And feel free to reach out for any queries or to discuss
          collaboration.
        </p>
      </div>
    </section>
  );
};

export default About;
