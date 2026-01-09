import React from "react";

export default function Contact() {
  return (
    <section className="contact-section" id="Contact">
      <p className="contact-subtitle">Get in touch</p>
      <h2 className="contact-title">Contact Me</h2>

      <div className="contact-info">
        {/* Phone */}
        <div className="contact-item">
          <span className="contact-icon">📞</span>
          <div>
            <h4>Phone</h4>
            <p>+1 437 667 1674</p>
          </div>
        </div>

        {/* Email */}
        <div className="contact-item">
          <span className="contact-icon">✉️</span>
          <div>
            <h4>Email</h4>
            <p>unnimayamadhav@gmail.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}
