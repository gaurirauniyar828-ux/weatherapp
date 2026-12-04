import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="card page-card">
      <h2>Get in touch</h2>
      <p>Have feedback or found a bug? Send a message and we'll get back to you.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          rows="4"
          placeholder="Your message"
          value={form.message}
          onChange={handleChange}
          required
        />
        <button type="submit" className="primary-button">
          Send message
        </button>
        {sent && <p className="success">Thanks! Your message has been sent.</p>}
      </form>
    </section>
  );
}

export default Contact;