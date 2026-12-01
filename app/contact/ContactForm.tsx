"use client";

import React, { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form slide-up glass-panel" style={{ animationDelay: "0.15s", textAlign: "center", justifyContent: "center", minHeight: "340px" }}>
        <h2>Message Received</h2>
        <p style={{ color: "var(--color-sand)", opacity: 0.85, lineHeight: 1.7 }}>
          Thank you, {firstName}. Your inquiry has been recorded for our Royal Concierge team.
          For urgent requests, you can also reach us directly on{" "}
          <a href="https://wa.me/61402740953" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-gold)" }}>
            WhatsApp
          </a>{" "}
          or at{" "}
          <a
            href={`mailto:cleopatra.silveraustralia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${firstName} ${lastName} (${email})\n\n${message}`)}`}
            style={{ color: "var(--color-gold)" }}
          >
            cleopatra.silveraustralia@gmail.com
          </a>.
        </p>
        <button
          type="button"
          className="btn-outline"
          style={{ alignSelf: "center", marginTop: "1rem" }}
          onClick={() => {
            setSubmitted(false);
            setFirstName("");
            setLastName("");
            setEmail("");
            setSubject("");
            setMessage("");
          }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form slide-up glass-panel" style={{ animationDelay: "0.15s" }} onSubmit={handleSubmit}>
      <h2>Send a Message</h2>
      <div className="form-row">
        <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
        <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
      </div>
      <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="text" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} required />
      <textarea placeholder="Your message..." rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
      <button type="submit" className="btn-gold">
        Send Message
      </button>
    </form>
  );
}
