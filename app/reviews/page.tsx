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
  const [reviews, setReviews] = React.useState(REVIEWS);
  const [showForm, setShowForm] = React.useState(false);
  const [reviewerName, setReviewerName] = React.useState("");
  const [reviewRating, setReviewRating] = React.useState(5);
  const [reviewText, setReviewText] = React.useState("");
  const [reviewSubmitted, setReviewSubmitted] = React.useState(false);

  const [plumes, setPlumes] = React.useState<{ delay: string; duration: string; startY: string; endY: string; size: string }[]>([]);

  React.useEffect(() => {
    const generated = [...Array(6)].map(() => ({
      delay: `${Math.random() * 8}s`,
      duration: `${15 + Math.random() * 10}s`,
      startY: `${30 + Math.random() * 50}vh`,
      endY: `${10 + Math.random() * 60}vh`,
      size: `${200 + Math.random() * 300}px`,
    }));
    setPlumes(generated);
  }, []);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewText.trim()) return;
    setReviews((prev) => [
      {
        name: reviewerName.trim(),
        rating: reviewRating,
        date: "Just now",
        text: reviewText.trim(),
        verified: false,
      },
      ...prev,
    ]);
    setReviewerName("");
    setReviewRating(5);
    setReviewText("");
    setShowForm(false);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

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
        {plumes.map((plume, i) => (
          <div 
            key={i} 
            className="smoke-plume" 
            style={{ 
              '--delay': plume.delay, 
              '--duration': plume.duration, 
              '--startY': plume.startY, 
              '--endY': plume.endY, 
              '--size': plume.size, 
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
          <button type="button" className="gr-leave-btn" onClick={() => setShowForm((v) => !v)}>
            {showForm ? "Cancel" : "Leave a Review"}
          </button>
          {reviewSubmitted && (
            <p style={{ color: "var(--color-gold)", fontSize: "0.85rem", marginTop: "0.9rem" }}>
              Thank you! Your royal review has been posted.
            </p>
          )}
        </div>

        {showForm && (
          <form className="review-form-box glass-panel slide-up" onSubmit={handleAddReview}>
            <h3>Share Your Experience</h3>
            <input
              type="text"
              placeholder="Your Name (e.g. Sarah J.)"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              required
            />
            <div className="review-rating-picker">
              <span>Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  aria-label={`Rate ${star} stars`}
                  style={{ background: "none", border: "none", padding: "4px", cursor: "pointer" }}
                >
                  <Star size={20} fill={star <= reviewRating ? "#fbbc05" : "none"} color="#fbbc05" />
                </button>
              ))}
            </div>
            <textarea
              placeholder="Tell us about your Cleopatra silver piece..."
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              required
            />
            <button type="submit" className="btn-gold">Submit Review</button>
          </form>
        )}
      </div>

      <div className="reviews-grid">
        {reviews.map((r, i) => (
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
            <p className="rc-text">&ldquo;{r.text}&rdquo;</p>
          </div>
        ))}
      </div>
    </div>
  );
}
