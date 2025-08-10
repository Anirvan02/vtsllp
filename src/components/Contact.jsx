import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, phone, email, city, state, message } = formData;

    if (!name || !phone || !email || !city || !state || !message) {
      alert("Please fill in all fields.");
      return;
    }

    const formDataObj = new FormData();
    formDataObj.append("access_key", "acc108cb-24de-45bf-9029-860cb668993e");
    formDataObj.append("subject", `Contact from ${name}`);
    formDataObj.append("Full Name", name);
    formDataObj.append("Phone", phone);
    formDataObj.append("Email", email);
    formDataObj.append("City / ZipCode", city);
    formDataObj.append("State", state);
    formDataObj.append("Message", message);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataObj,
      });

      const result = await res.json();

      if (result.success) {
        setSuccess(true);
        setFormData({
          name: "",
          phone: "",
          email: "",
          city: "",
          state: "",
          message: "",
        });
      } else {
        alert("❌ Submission failed. Try again.");
      }
    } catch (error) {
      alert("❌ Error occurred. Try again.");
    }
  };

  return (
    <>
      <section id="contact" className="contact-section">
        <div className="contact-left">
          <h2>Get in Touch</h2>
          <h3>Address</h3>
          <p>Hadapsar, Pune, India - 412308</p>
          <h3>Contacts</h3>
          <p>Phone No: +91 8828880188 / 8828881088</p>
          <p>
            Email id:{" "}
            <a href="mailto:info@trianglestudio.com">info@trianglestudio.com</a>
          </p>
          <div className="social-icons">
            <a href="https://www.facebook.com/share/1NV5gkrXaU/">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://www.instagram.com/visualtrianglesstudio_official/profilecard/?igsh=OW9oZjM2eHZpb3Jy">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://youtube.com/@visualtrianglesstudio698?si=YZa5-TNWM3jXFSNT">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="https://www.linkedin.com/company/visualtriangles-studio/">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>

        <div className="contact-right">
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="access_key" value="acc108cb-24de-45bf-9029-860cb668993e" />
            <label>Full Name:</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Email:</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <div className="form-row">
              <div>
                <label>City / ZipCode:</label>
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>State:</label>
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label>Message:</label>
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">Submit</button>
          </form>

          {success && (
            <div className="success-alert">
              ✅ Form has been submitted successfully! Kindly refresh the page.
            </div>
          )}
        </div>
      </section>
      <footer className="site-footer">
        <p>Copyright © 2025 Visual Triangles Studio</p>
      </footer>
    </>
  );
};

export default Contact;