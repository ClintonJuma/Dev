import { useState } from "react";
import axios from "axios";

const API_URL = "https://clinton-portfolio-backend.onrender.com/api/projects/contact/";

function Contacts() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;
    setIsSending(true);
    setStatus({ type: "pending", message: "Sending your message…" });
    try {
      await axios.post(API_URL, formData, {
        timeout: 20000,
        headers: { "Content-Type": "application/json" }
      });
      setStatus({ type: "success", message: "Your message has been sent. Thank you for reaching out." });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus({ type: "error", message: "The form could not send your message. Please email me directly instead." });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="content-section contact-section">
      <div className="section-shell">
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">05 — Contact</p>
            <h2>Let’s make technology <span>work better.</span></h2>
            <p>I’m open to ICT support, IT operations, networking and related technology opportunities. If you have a role, project or question in mind, I’d be glad to hear from you.</p>
            <a className="contact-email" href="mailto:clintonjuma4400@gmail.com">clintonjuma4400@gmail.com <span aria-hidden="true">↗</span></a>
            <div className="contact-meta"><span>Nairobi, Kenya</span><span>+254 794 063 568</span></div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>Send a message</span><span className="form-required">* Required fields</span></div>
            <label htmlFor="contact-name">Your name <span>*</span></label>
            <input id="contact-name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" maxLength="100" required />
            <label htmlFor="contact-email">Email address <span>*</span></label>
            <input id="contact-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
            <label htmlFor="contact-message">How can I help? <span>*</span></label>
            <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me a little about your enquiry…" rows="5" maxLength="5000" required />
            <button className="button button-primary submit-button" type="submit" disabled={isSending}>
              {isSending ? "Sending…" : "Send message"} <span aria-hidden="true">↗</span>
            </button>
            {status.message && <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.message}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
