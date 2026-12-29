import { useState } from "react";
import axios from "axios";
import "../styles/Contacts.css";

import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub } from "../icons/icons";

function Contacts() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;
    setIsSending(true);
    setStatus("Sending your message...");

    try {
      await axios.post("https://clinton-portfolio-backend.onrender.com/api/projects/contact/", formData);
      setStatus("Message sent. Thank you for getting in touch.");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact form submission failed.", error);
      setStatus("Your message could not be sent. Please email me directly.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="container">
      <p className="section-subtitle text-center">CONTACT</p>
      <h2 className="section-title text-center mb-5">Get in touch</h2>
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="contact-card">
            <p className="contact-text">
              Open to ICT support, systems, data and junior development opportunities.
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <h5><FaEnvelope className="contact-icon" aria-hidden="true" /> Email</h5>
                <p><a href="mailto:clintonjuma4400@gmail.com">clintonjuma4400@gmail.com</a></p>
              </div>
              <div className="contact-item">
                <h5><FaPhone className="contact-icon" aria-hidden="true" /> Phone</h5>
                <p><a href="tel:+254794063568">+254 794 063 568</a></p>
              </div>
              <div className="contact-item">
                <h5><FaMapMarkerAlt className="contact-icon" aria-hidden="true" /> Location</h5>
                <p>Nairobi, Kenya</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
              </div>
              <div className="mb-3">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="Your email" required />
              </div>
              <div className="mb-3">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="How can I help?" rows="5" required />
              </div>
              <button type="submit" className="btn btn-primary contact-submit" disabled={isSending}>
                <FaEnvelope className="button-icon" aria-hidden="true" />
                {isSending ? "Sending..." : "Send Message"}
              </button>
              {status && <p className="contact-status" role="status" aria-live="polite">{status}</p>}
            </form>

            <div className="contact-buttons">
              <a href="https://github.com/ClintonJuma" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light hero-btn">
                <FaGithub className="button-icon" aria-hidden="true" /> GitHub Profile
              </a>
              <a href="mailto:clintonjuma4400@gmail.com" className="btn btn-primary hero-btn">
                <FaEnvelope className="button-icon" aria-hidden="true" /> Email Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
