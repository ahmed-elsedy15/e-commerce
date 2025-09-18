import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <form className="contact-form">
          <div className="form-group">
            <input type="text" required />
            <label>Full Name</label>
          </div>

          <div className="form-group">
            <input type="email" required />
            <label>Email</label>
          </div>

          <div className="form-group">
            <input type="tel" required />
            <label>Phone Number</label>
          </div>

          <div className="form-group">
            <textarea rows="4" required></textarea>
            <label>Message</label>
          </div>

          <button type="submit" className="btn2">Send Message</button>
        </form>
      </div>
    </section>
  );
}
