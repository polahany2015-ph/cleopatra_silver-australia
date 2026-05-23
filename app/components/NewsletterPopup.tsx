"use client";

import React, { useState, useEffect } from "react";
import { X, Mail, User } from "lucide-react";
import "./NewsletterPopup.css";

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show if haven't seen it yet
    const hasSeen = localStorage.getItem("cleopatraPopupSeen");
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setVisible(false);
    localStorage.setItem("cleopatraPopupSeen", "true");
  };

  if (!visible) return null;

  return (
    <div className="newsletter-overlay fade-in">
      <div className="newsletter-modal slide-up">
        <button className="close-btn" onClick={closePopup}>
          <X size={24} />
        </button>
        
        <div className="newsletter-content">
          <h2 className="newsletter-title">10% OFF</h2>
          <h3 className="newsletter-subtitle">Your First Royal Order</h3>
          <p className="newsletter-desc">
            Join the Cleopatra VIP list for exclusive drops, early access, and royal discounts.
          </p>
          
          <form className="newsletter-form" onSubmit={(e) => {
            e.preventDefault();
            closePopup(); // Mock successful submission
          }}>
            <div className="input-group">
              <User size={18} className="input-icon" />
              <input type="text" placeholder="Full Name" required />
            </div>
            <div className="input-group">
              <Mail size={18} className="input-icon" />
              <input type="email" placeholder="Email Address" required />
            </div>
            
            <button type="submit" className="newsletter-submit">
              CLAIM MY 10% OFF
            </button>
          </form>
          <p className="newsletter-terms">
            By signing up, you agree to receive marketing updates from Cleopatra.
          </p>
        </div>
      </div>
    </div>
  );
}
