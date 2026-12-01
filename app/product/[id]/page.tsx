"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { Star, ShieldCheck, Sparkles, Award, Crown, CheckCircle, Gem, Hammer } from "lucide-react";
import { getProductById, ALL_PRODUCTS } from "../../../lib/products";
import "./page.css";

const BENEFIT_ICONS: Record<string, React.ReactNode> = {
  "925 Sterling Silver": <Award size={20} />,
  "Premium 925 Silver": <Award size={20} />,
  "Handcrafted in Egypt": <Sparkles size={20} />,
  "Hand-Crafted in Egypt": <Sparkles size={20} />,
  "Certificate of Authenticity": <CheckCircle size={20} />,
  "Adjustable Band": <Gem size={20} />,
  "Artisan Engraved": <Hammer size={20} />,
  "12 Scarab Charms": <Crown size={20} />,
  "Lobster Clasp Closure": <ShieldCheck size={20} />,
  "22-inch Box Chain": <Gem size={20} />,
  "Gift-Ready Packaging": <Sparkles size={20} />,
  "Authentic Cartouche Design": <Crown size={20} />,
  "Limited Royal Edition": <Crown size={20} />,
  "Symbol of Life": <Sparkles size={20} />,
  "Two-Tone Silver/Gold Style": <Gem size={20} />,
  "Iconic Pharaoh Mask": <Crown size={20} />,
  "Highly Detailed Relief": <Hammer size={20} />,
  "Detailed Humanoid Form": <Crown size={20} />,
  "Large Statement Piece": <Crown size={20} />,
  "Gold-Plated Relief": <Gem size={20} />,
  "Hand-Chased Border": <Hammer size={20} />,
  "Scarab and Ankh Combined": <Crown size={20} />,
  "High-Contrast Two-Tone": <Gem size={20} />,
  "Authentic Egyptian Symbolism": <Crown size={20} />,
  "Iconic Nefertiti Bust": <Crown size={20} />,
  "Gold-Plated Crown": <Crown size={20} />,
  "Exquisite Detail": <Sparkles size={20} />,
  "Inspired by Bastet": <Crown size={20} />,
  "Elegant Seated Form": <Sparkles size={20} />,
  "Sterling Silver with Gold": <Gem size={20} />,
  "Unique Bell Design": <Sparkles size={20} />,
  "Sacred Lotus Petals": <Sparkles size={20} />,
  "Iconic Pyramids Design": <Crown size={20} />,
  "Detailed Texture": <Hammer size={20} />,
  "Exclusive Royal Design": <Crown size={20} />,
  "Detailed Relief": <Hammer size={20} />,
};

export default function ProductPage() {
  const params = useParams();
  const { addToCart } = useCart();

  // Safe params.id extraction (could be string | string[])
  const rawId = params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId ?? "";

  // Look up real product from shared data, fall back to first product
  const product = getProductById(id) ?? ALL_PRODUCTS[0];

  const images = product.secondaryImage 
    ? [product.image, product.secondaryImage] 
    : [product.image];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-page-container main-container fade-in">
      {/* Animated Pharaonic Background & Magical Orbs */}
      <div className="product-bg-animation"></div>
      <div className="magical-orb orb-1"></div>
      <div className="magical-orb orb-2"></div>
      <div className="magical-orb orb-3"></div>
      <div className="magical-orb orb-4"></div>
      <div className="magical-orb orb-5"></div>

      {/* Breadcrumb */}
      <div className="product-breadcrumb">
        <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
        <span style={{ margin: '0 8px', opacity: 0.5 }}>›</span>
        <Link href="/shop" style={{ color: 'inherit', textDecoration: 'none' }}>Shop Collection</Link>
        <span style={{ margin: '0 8px', opacity: 0.5 }}>›</span>
        <span style={{ color: 'var(--color-gold)' }}>{product.name}</span>
      </div>

      <div className="product-grid">
        {/* Left: Image Gallery */}
        <div className="product-gallery slide-up">
          <div className="main-image-wrapper glass-panel relative">
            <div className="luxury-spotlight"></div>
            <div className="divine-frame-border"></div>
            <div className="hieroglyphic-overlay-mini"></div>
            <img
              src={activeImage}
              alt={product.name}
              className="main-image"
              onError={(e) => {
                (e.target as HTMLImageElement).style.opacity = "0.3";
              }}
            />
          </div>
          <div className="thumbnail-list">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`thumbnail-btn ${activeImage === img ? "active" : ""}`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="product-info-segment slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="product-tags">
            <span className="product-category-tag">{product.category}</span>
            {product.tag && <span className="product-badge">{product.tag}</span>}
          </div>
          
          <div className="product-header">
            <h1 className="product-title">{product.name}</h1>
            <div className="product-price-row">
              <p className="product-price">${product.price.toFixed(2)} AUD</p>

              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < Math.floor(product.rating) ? "var(--color-gold)" : "none"}
                      color="var(--color-gold)"
                    />
                  ))}
                </div>
                <span className="review-count">({product.reviews} Royal Reviews)</span>
              </div>
            </div>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-benefits">
            {product.benefits.map((b, idx) => (
              <div key={idx} className="benefit-item">
                <span className="benefit-icon">
                  {BENEFIT_ICONS[b.text] ?? <ShieldCheck size={20} />}
                </span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>

            <button className="btn-gold add-to-cart-btn" onClick={handleAddToCart}>
              {added ? "✓ Added to Cart" : "Add to Cart"}
            </button>
          </div>

          <Link href="/cart" className="btn-outline view-cart-btn" style={{ display: added ? "inline-block" : "none" }}>
            View Cart
          </Link>

          <div className="product-accordion">
            <details>
              <summary>Materials & Hallmarks</summary>
              <div className="details-content">{product.ingredients}</div>
            </details>
            <details>
              <summary>Care Instructions</summary>
              <div className="details-content">{product.howToUse}</div>
            </details>
            <details>
              <summary>Shipping to Australia</summary>
              <div className="details-content">
                Free insured shipping on all orders. Standard delivery 5–10 business days.
                Express 3–5 business days available at checkout.
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* You May Also Like Section */}
      <div className="suggested-products fade-in" style={{ marginTop: '5rem', borderTop: '1px solid rgba(212, 175, 55, 0.2)', paddingTop: '3rem' }}>
        <h2 style={{ fontFamily: 'var(--font-cinzel), serif', fontSize: '1.8rem', textAlign: 'center', marginBottom: '2rem', color: 'var(--color-gold)' }}>YOU MAY ALSO LIKE</h2>
        <div className="suggested-products-slider">
          {ALL_PRODUCTS.filter(p => p.id !== product.id).slice(0, 3).map(p => (
            <Link href={`/product/${p.id}`} key={p.id} style={{ textDecoration: 'none', minWidth: '220px', maxWidth: '280px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ backgroundColor: 'var(--color-black)', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(212, 175, 55, 0.1)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <img src={p.image} alt={p.name} style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }} />
                <div style={{ padding: '1rem', textAlign: 'center' }}>
                  <h4 style={{ color: 'var(--color-sand)', fontSize: '1rem', marginBottom: '0.5rem', fontFamily: "'Inter', sans-serif" }}>{p.name}</h4>
                  <p style={{ color: 'var(--color-gold)', margin: 0 }}>${p.price.toFixed(2)} AUD</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
