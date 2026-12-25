import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "39bd25bb-4a2b-4401-8d4c-f6928bc8ab13",
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: formData.name,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-light">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
        </div>

        <div className="contact-grid">
          {/* Left: Contact Info Cards */}
          <div>
            <p style={{ color: "#334155", lineHeight: 1.65 }}>
              I&apos;m currently open to Intern Full-Stack Developer, Junior Web
              Developer, and Software Engineering opportunities. Feel free to
              reach out!
            </p>

            <div className="contact-info-list">
              <a
                href={`mailto:${personalInfo.email}`}
                className="contact-info-item"
              >
                <Mail size={20} color="#60a5fa" />
                <span>{personalInfo.email}</span>
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                className="contact-info-item"
              >
                <Phone size={20} color="#60a5fa" />
                <span>{personalInfo.phone}</span>
              </a>

              <div className="contact-info-item">
                <MapPin size={20} color="#60a5fa" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Right: Working Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={status === "sending"}
              style={{ justifyContent: "center" }}
            >
              <Send size={16} />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  color: "#60a5fa",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={16} /> Message sent successfully! I&apos;ll get
                back to you soon.
              </p>
            )}

            {status === "error" && (
              <p style={{ color: "#f87171", fontSize: "0.9rem" }}>
                Something went wrong. Please email me directly at{" "}
                {personalInfo.email}.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}