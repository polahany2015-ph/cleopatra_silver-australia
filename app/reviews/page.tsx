"use client";

import React from "react";
import "./reviews.css";
import { Star, CheckCircle } from "lucide-react";

const REVIEWS = [
  { name: "Sarah J.", rating: 5, date: "2 days ago", text: "Absolutely stunning pieces! The quality is matched only by their incredible customer service. Express shipping completely saved me for a last minute gift.", verified: true },
  { name: "Jessica M.", rating: 5, date: "1 week ago", text: "Bought the engraved silver pendant for my mother. She was moved to tears. The Egyptian motif adds such a unique, regal touch that you don't find at typical jewelers.", verified: true },
  { name: "Chloe T.", rating: 5, date: "2 weeks ago", text: "10/10 shopping experience. The unboxing alone felt like opening treasure. The 925 sterling feels heavy and premium.", verified: true },
  { name: "Mark V.", rating: 4, date: "1 month ago", text: "Great quality cufflinks. Delivery took an extra day due to local post, but the product itself is flawless. Will definitely buy again.", verified: true },
  { name: "Elena R.", rating: 5, date: "1 month ago", text: "I've been a VIP member for 3 months now. The early access drops are fantastic and the complimentary engraving makes every piece special.", verified: true },
  { name: "Sophie L.", rating: 5, date: "2 months ago", text: "The details on the Horus eye ring are mesmerising. You can tell real craftsmen made this. True Egyptian luxury in Australia!", verified: true },
];

export default function ReviewsPage() {
  return (
    <div className="reviews-page main-container fade-in">
      {/* Decorative PHARAOH Figure */}
      <div className="decorative-figure-wrapper">
        <img 
          src="/assets/golden_pharaoh_guard.jpg" 
          alt="" 
          className="reviews-pharaoh-img" 
          aria-hidden="true" 
        />
      </div>

      {/* Animated Smoke Effect */}
      <div className="smoke-container">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i} 
            className="smoke-plume" 
            style={{ 
              '--delay': `${Math.random() * 8}s`, 
              '--duration': `${15 + Math.random() * 10}s`, 
              '--startY': `${30 + Math.random() * 50}vh`, 
              '--endY': `${10 + Math.random() * 60}vh`, 
              '--size': `${200 + Math.random() * 300}px`, 
            } as React.CSSProperties}
          ></div>
        ))}
      </div>

      <div className="reviews-header text-center">
        <h1 className="section-title">ROYAL TESTIMONIALS</h1>
        <div className="title-decorator mx-auto"></div>
        <p className="reviews-subtitle">What Our Queens & Kings Say</p>
        
        <div className="google-review-badge">
          <div className="gr-score">
            <span className="gr-number">4.9</span>
            <div className="gr-stars">
              <Star fill="#fbbc05" color="#fbbc05" size={24} />
              <Star fill="#fbbc05" color="#fbbc05" size={24} />
              <Star fill="#fbbc05" color="#fbbc05" size={24} />
              <Star fill="#fbbc05" color="#fbbc05" size={24} />
              <Star fill="#fbbc05" color="#fbbc05" size={24} />
            </div>
          </div>
          <p className="gr-text">Based on 200+ Reviews</p>
          <button className="gr-leave-btn">Leave a Review</button>
        </div>
      </div>

      <div className="reviews-grid">
        {REVIEWS.map((r, i) => (
          <div className="review-card slide-up" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="rc-header">
              <div className="rc-user">
                <div className="rc-avatar">{r.name.charAt(0)}</div>
                <div className="rc-user-info">
                  <h4>{r.name}</h4>
                  <span className="rc-date">{r.date}</span>
                </div>
              </div>
              <div className="rc-google-icon">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" width="20" />
              </div>
            </div>
            <div className="rc-stars-row">
               {[...Array(5)].map((_, idx) => (
                 <Star key={idx} size={14} fill={idx < r.rating ? "#fbbc05" : "none"} color={idx < r.rating ? "#fbbc05" : "#555"} />
               ))}
               {r.verified && <span className="rc-verified"><CheckCircle size={12} /> Verified</span>}
            </div>
            <p className="rc-text">"{r.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}
