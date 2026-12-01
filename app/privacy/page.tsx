import React from "react";
import "../story/story.css"; // Reuse story css for standard static pages

export default function PrivacyPage() {
  return (
    <div className="story-container main-container fade-in" style={{ paddingTop: "2.5rem", paddingBottom: "4rem", flexDirection: "column", alignItems: "stretch", gap: "1rem" }}>
      <div className="story-header" style={{ marginBottom: "1.5rem", textAlign: "center" }}>
        <h1 className="story-title" style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)" }}>PRIVACY POLICY</h1>
        <div className="title-decorator" style={{ margin: "0.75rem auto 0" }}></div>
      </div>
      
      <div className="story-content" style={{ maxWidth: "800px", margin: "0 auto", color: "var(--color-sand)" }}>
        <p><strong>Last Updated: {new Date().getFullYear()}</strong></p>
        
        <h2 style={{ color: "var(--color-gold)", marginTop: "2rem", marginBottom: "1rem" }}>1. Information We Collect</h2>
        <p>We collect information you provide directly to us when you make a purchase, create an account, or contact us for support. This includes your name, email address, shipping address, and payment information.</p>
        
        <h2 style={{ color: "var(--color-gold)", marginTop: "2rem", marginBottom: "1rem" }}>2. How We Use Your Information</h2>
        <p>We use the information we collect to process transactions, send order confirmations, provide customer service, and communicate with you about products, services, and promotions.</p>
        
        <h2 style={{ color: "var(--color-gold)", marginTop: "2rem", marginBottom: "1rem" }}>3. Australian Consumer Law</h2>
        <p>We comply fully with the Australian Privacy Principles (APPs) contained in the Privacy Act 1988 (Cth). Your personal information is stored securely and never sold to third parties.</p>
        
        <h2 style={{ color: "var(--color-gold)", marginTop: "2rem", marginBottom: "1rem" }}>4. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us via our Contact page or write to us at our registered Sydney address.</p>
      </div>
    </div>
  );
}
