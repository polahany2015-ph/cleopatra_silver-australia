import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact Us | CLEOPATRA",
  description: "Get in touch with the Cleopatra royal team.",
};

export default function ContactPage() {
  return (
    <div className="contact-page main-container fade-in">
      <div className="contact-header">
        <img src="/deco-wings.png" alt="" className="contact-wings" />
        <h1>CONTACT THE COURT</h1>
        <div className="title-decorator" />
        <p>We'd love to hear from you, your majesty</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info slide-up">
          <h2>Royal Support</h2>
          <div className="contact-info-item">
            <span className="contact-label">📧 Email</span>
            <a href="mailto:cleopatra.silveraustralia@gmail.com">cleopatra.silveraustralia@gmail.com</a>
          </div>
          <div className="contact-info-item">
            <span className="contact-label">📞 Phone</span>
            <a href="tel:0402740953">0402 740 953</a>
          </div>
          <div className="contact-info-item">
            <span className="contact-label">🕐 Hours</span>
            <p>Mon – Fri: 9am – 5pm AEST</p>
          </div>
          <div className="contact-info-item">
            <span className="contact-label">📦 Returns</span>
            <Link href="/shipping">View Shipping & Returns Policy</Link>
          </div>
        </div>

        <form className="contact-form slide-up glass-panel" style={{ animationDelay: "0.15s" }}>
          <h2>Send a Message</h2>
          <div className="form-row">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>
          <input type="email" placeholder="Email Address" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your message..." rows={5} required />
          <button type="submit" className="btn-gold">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
