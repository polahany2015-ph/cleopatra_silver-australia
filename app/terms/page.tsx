import React from "react";
import "../story/story.css"; // Reuse story css for standard static pages

export default function TermsPage() {
  return (
    <div className="story-container main-container fade-in" style={{ paddingTop: "2.5rem", paddingBottom: "4rem", flexDirection: "column", alignItems: "stretch", gap: "1rem" }}>
      <div className="story-header" style={{ marginBottom: "1.5rem", textAlign: "center" }}>
        <h1 className="story-title" style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)" }}>TERMS OF SERVICE</h1>
        <div className="title-decorator" style={{ margin: "0.75rem auto 0" }}></div>
      </div>
      
      <div className="story-content" style={{ maxWidth: "800px", margin: "0 auto", color: "var(--color-sand)" }}>
        <p><strong>Last Updated: {new Date().getFullYear()}</strong></p>
        
        <h2 style={{ color: "var(--color-gold)", marginTop: "2rem", marginBottom: "1rem" }}>1. Acceptance of Terms</h2>
        <p>By accessing and using the CLEOPATRA Luxury Silver website, you accept and agree to be bound by the terms and provision of this agreement.</p>
        
        <h2 style={{ color: "var(--color-gold)", marginTop: "2rem", marginBottom: "1rem" }}>2. Products and Pricing</h2>
        <p>All prices are listed in Australian Dollars (AUD). Prices and availability of products are subject to change without notice. We reserve the right to refuse or cancel any order placed for a product listed at an incorrect price.</p>
        
        <h2 style={{ color: "var(--color-gold)", marginTop: "2rem", marginBottom: "1rem" }}>3. Quality Guarantee</h2>
        <p>We stand by the authenticity of our Pharaonic Silver. Each piece is guaranteed to be 925 Sterling Silver unless otherwise stated. Your rights under the Australian Consumer Law are preserved.</p>
        
        <h2 style={{ color: "var(--color-gold)", marginTop: "2rem", marginBottom: "1rem" }}>4. Shipping and Delivery</h2>
        <p>We offer complimentary shipping within Australia. Delivery times are estimates and commence from the date of shipping, rather than the date of order.</p>
      </div>
    </div>
  );
}
