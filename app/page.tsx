"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { ALL_PRODUCTS } from "../lib/products";
import SplineViewer from "./components/SplineViewer";
import "./page.css";

// Pull first 4 products from shared data to keep home + detail pages in sync
const FEATURED_PRODUCTS = ALL_PRODUCTS.slice(0, 4);

const CATEGORIES = [
  { name: "Jewellery", tag: "ROYAL CHOICE", icon: "/value-horus.jpg", link: "/shop?category=Jewellery" },
  { name: "Collectibles", tag: "BEST SELLER", icon: "/value-sphinx.jpg", link: "/shop?category=Collectibles" },
  { name: "Gift Sets", tag: "GIFT SETS", icon: "/value-ankh.jpg", link: "/shop?category=Gift Sets" },
  { name: "Silver", tag: "NEW ARRIVAL", icon: "/value-scarab.jpg", link: "/shop?category=Jewellery" },
  { name: "Wellness", tag: "COMING SOON", icon: "/value-eye.jpg", link: "/shop" },
];

const MINI_CATALOG_PRODUCTS = ALL_PRODUCTS.slice(4, 14);

export default function Home() {
  useEffect(() => {
    // Attempt to hide the Spline hint via shadowRoot injection for all viewers
    const hideSplineHints = () => {
      const viewers = document.querySelectorAll('spline-viewer');
      viewers.forEach(viewer => {
        if (viewer && viewer.shadowRoot) {
          const style = document.createElement('style');
          style.textContent = `
            #interaction-prompt, 
            [id*="interaction-prompt"],
            .interaction-prompt,
            #logo,
            .logo { 
              display: none !important; 
              visibility: hidden !important; 
              opacity: 0 !important;
              pointer-events: none !important;
            }
          `;
          viewer.shadowRoot.appendChild(style);
        }
      });
    };

    // Run immediately and also after a short delay to ensure the shadowRoot is initialized
    hideSplineHints();
    const timer = setTimeout(hideSplineHints, 1000);
    const timer2 = setTimeout(hideSplineHints, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="home-wrapper">
      {/* SPLINE 3D HERO SECTION */}
      <section className="hero-section fade-in">
        <Script 
          type="module" 
          src="https://unpkg.com/@splinetool/viewer@1.12.92/build/spline-viewer.js" 
          strategy="afterInteractive"
        />
        <div className="spline-container">
          <SplineViewer url="https://prod.spline.design/NDw59fNbDULjjbdE/scene.splinecode" />
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content slide-up">
          <img src="/deco-wings.png" alt="" className="deco-wings" />
          <p className="hero-tagline">Rule Your Beauty</p>
          <Link href="/shop" className="hero-cartouche-btn">
            <span className="cartouche-text">SHOP ROYAL COLLECTION</span>
          </Link>
        </div>
      </section>

      {/* ORIGINAL CATEGORIES RESTORED */}
      <section className="categories-section main-container fade-in">
        <div className="section-title-wrapper relative">
          <div className="lotus-wrapper">
            <img src="/uploaded-lotus.png" alt="Royal Lotus" className="deco-lotus-cat-img" />
          </div>
          <h2 className="section-title">EXPLORE ROYAL BEAUTY</h2>
          <div className="title-decorator"></div>
        </div>
        
        <div className="categories-grid">
          {CATEGORIES.map((cat, idx) => {
            return (
              <Link href={cat.link} key={idx} className="category-card hover-glow">
                <div className="category-icon-wrapper">
                  <img src={cat.icon} alt={cat.name} className="category-img-icon" />
                </div>
                <h3>{cat.name}</h3>
                <div className="category-tag">{cat.tag}</div>
              </Link>
            );
          })}
        </div>
      </section>



      {/* FEATURED AUSTRALIAN SILVER PRODUCTS */}
      <section className="featured-section main-container fade-in flex-featured">
        <div className="pillar-wrapper-animated left-pillar">
          <div className="magical-orb orb-1"></div>
          <div className="magical-orb orb-2"></div>
          <div className="magical-orb orb-3"></div>
          <div className="magical-orb orb-4"></div>
          <div className="magical-orb orb-5"></div>
          <img src="/uploaded-pillar.png" alt="" className="deco-pillar-inline left" />
        </div>
        
        <div className="featured-content-center">
          <div className="section-title-wrapper">
            <h2 className="section-title">AUSTRALIAN SILVER EXCLUSIVES</h2>
            <div className="title-decorator"></div>
          </div>
          <div className="products-grid">
            {FEATURED_PRODUCTS.map((prod) => (
              <Link href={`/product/${prod.id}`} key={prod.id} className="product-card">
                <div className="product-image-wrapper">
                  {prod.tag && <span className="product-tag">{prod.tag}</span>}
                  <div className="product-image-placeholder">
                    <img src={prod.image} alt={prod.name} className="product-image" onError={(e) => {
                       (e.target as HTMLImageElement).src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
                       (e.target as HTMLImageElement).className = 'product-image fallback-silver-img';
                    }} />
                  </div>
                </div>
                <div className="product-info">
                  <h3>{prod.name}</h3>
                  <p className="price">${prod.price} AUD</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="pillar-wrapper-animated right-pillar">
          <div className="magical-orb orb-1"></div>
          <div className="magical-orb orb-2"></div>
          <div className="magical-orb orb-3"></div>
          <div className="magical-orb orb-4"></div>
          <div className="magical-orb orb-5"></div>
          <img src="/uploaded-pillar.png" alt="" className="deco-pillar-inline right" />
        </div>
      </section>

      {/* AUSTRALIA CATALOG HIGHLIGHT WITH ULTIMATE DARK UI EMBEDDED */}
      <section className="australia-catalog-section main-container fade-in">
        <div className="elegant-catalog-frame slide-up catalog-split-layout">
          
          <div className="catalog-left-panel">
            <div className="luxury-double-frame" style={{ position: 'relative' }}>
              <div className="catalog-image-full-wrapper" style={{ height: 'auto', display: 'flex' }}>
                 <img src="/australia_silver_ad.jpg" alt="Egypt to Australia Silver" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                 <div className="catalog-overlay-blend"></div>
              </div>
            </div>
            <div style={{ marginTop: '2.5rem', textAlign: 'center', padding: '0 1rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#d4af37', fontFamily: 'var(--font-cinzel), serif', fontSize: '1.35rem', letterSpacing: '0.15em', marginBottom: '0.8rem', textTransform: 'uppercase' }}>FROM ANCIENT EGYPT TO AUSTRALIA</h3>
                <p style={{ color: '#E8DCC3', opacity: 0.85, fontSize: '0.95rem', lineHeight: '1.7', letterSpacing: '0.03em' }}>
                  The finest high-quality silver products from Egypt to Australia,<br/>
                  featuring all the magnificent arts of ancient Egyptian civilization.
                </p>
              </div>
              <div className="luxury-double-frame" style={{ position: 'relative', marginTop: 'auto', marginBottom: '1.5rem', alignSelf: 'center', width: '90%' }}>
                <div className="catalog-image-full-wrapper" style={{ height: 'auto', display: 'flex' }}>
                   <img src="/assets/cleopatra_portrait.jpg" alt="Cleopatra Portrait" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                </div>
              </div>
           </div>
          </div>
          
          <div className="catalog-text-side ultimate-dark-panel relative">
             <div className="hieroglyph-bg"></div>
             <div className="magical-dust dust-1"></div>
             <div className="magical-dust dust-2"></div>
             <div className="magical-dust dust-3"></div>
             <div className="magical-dust dust-4"></div>
             <div className="magical-dust dust-5"></div>
             <div className="magical-dust dust-6"></div>
             <div className="magical-dust dust-7"></div>
             <div className="magical-dust dust-8"></div>
             <div className="magical-dust dust-9"></div>
             <div className="magical-dust dust-10"></div>
             <div className="magical-dust dust-11"></div>
             <div className="magical-dust dust-12"></div>
             <div className="magical-dust dust-13"></div>
             <div className="magical-dust dust-14"></div>
             <div className="magical-dust dust-15"></div>
             <div className="magical-dust dust-16"></div>
             <div className="magical-dust dust-17"></div>
             <div className="magical-dust dust-18"></div>

             <div className="ultimate-hero-content-mini">
               <img src="/deco-wings.png" alt="Cleopatra Crest" className="ultimate-crest-mini" />
               <div className="cleopatra-english-mini" style={{ color: "silver", fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "5px" }}>Cleopatra</div>
               <h2 className="mini-panel-title">SILVER PRODUCTS</h2>
             </div>
             
             <div className="ultimate-actions-mini">
               <Link href="/shop" className="btn-gold-filled-mini">Shop Now</Link>
               <Link href="/shop" className="btn-gold-outline-mini">Future Products</Link>
             </div>

             <div className="ultimate-featured-section-mini">
               <h3 className="ultimate-featured-title-mini">Featured Products</h3>
               <div className="ultimate-products-grid-mini">
                  {MINI_CATALOG_PRODUCTS.map((prod) => (
                    <Link href={`/product/${prod.id}`} key={prod.id} className="ultimate-card-mini">
                      <div className="ultimate-card-img-box-mini">
                        <div className="card-spotlight-mini"></div>
                        <img src={prod.image} alt={prod.name} className="ultimate-card-img" />
                      </div>
                      <h4>{prod.name}</h4>
                      <p>${prod.price}.00 AUD</p>
                    </Link>
                  ))}
                </div>
             </div>
             
             <div className="ultimate-trust-bar-mini">
               <div className="trust-item">✦ Free Shipping in Australia</div>
               <div className="trust-item">✦ Delivery Times</div>
               <div className="trust-item">✦ Credit Card, PayPal</div>
             </div>
          </div>

        </div>
      </section>

      {/* BRAND STORY */}
      <section className="brand-story-section fade-in">
        <div className="story-container">
          <div className="story-image-wrapper">
             <img src="/deco-head.png" alt="Queen Cleopatra" className="story-main-image" />
          </div>
          <div className="brand-story-content slide-up">
            <h2>THE STORY OF CLEOPATRA</h2>
            <p>
              Inspired by the legendary beauty and power of Cleopatra, our brand celebrates 
              timeless elegance, royal confidence, and modern luxury.
            </p>
            <p>
              Discover our exclusive range of handcrafted Pharaonic Silver, meticulously 
              designed for the discerning Australian market. We believe every person deserves 
              to experience beauty and luxury like a queen.
            </p>
            <Link href="/story" className="btn-gold-pill">LEARN MORE</Link>
          </div>
        </div>
      </section>

      {/* LOCATION & SHIPPING SECTION */}
      <section className="location-section main-container fade-in">
        <div className="location-split-layout">
          <div className="location-info slide-up">
             <h2 className="section-title" style={{ fontSize: '1.8rem' }}>OUR ROYAL LOCATION</h2>
             <div className="title-decorator" style={{ margin: "0 auto 2rem auto" }}></div>
             <div className="location-details">
                <h3 style={{ color: '#d4af37', fontFamily: 'var(--font-cinzel), serif', marginBottom: '0.5rem', letterSpacing: '2px', fontSize: '1.5rem', textTransform: 'uppercase' }}>Thornton, Newcastle</h3>
                <h4 style={{ color: '#c0c0c0', marginBottom: '1.5rem', fontWeight: 300, fontSize: '1.1rem', letterSpacing: '1px' }}>New South Wales, Australia</h4>
                <p className="shipping-info" style={{ color: '#E8DCC3', padding: '1rem', border: '1px solid rgba(212, 175, 55, 0.3)', borderRadius: '4px', background: 'rgba(212, 175, 55, 0.05)', display: 'inline-block', fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.5px' }}>
                   ✦ Shipping proudly to <strong style={{ color: '#d4af37' }}>all of Australia</strong> ✦
                </p>
             </div>
             
             <div className="map-pharaonic-container" style={{ marginTop: '2.5rem' }}>
               <div className="map-inner-border">
                 <iframe
                 src="https://maps.google.com/maps?q=Thornton,%20Newcastle,%20New%20South%20Wales&t=&z=13&ie=UTF8&iwloc=&output=embed"
                 width="100%"
                 height="300"
                 style={{ border: 0 }}
                 allowFullScreen={true}
                 loading="lazy"
                 referrerPolicy="no-referrer-when-downgrade"
               ></iframe>
               </div>
             </div>
          </div>
          

          <div className="location-image-wrapper slide-up" style={{ animationDelay: '0.2s' }}>
             <div className="luxury-double-frame">
               <img src="/location_cleopatra.jpg" alt="Cleopatra Location Feature" className="location-feature-image" />
             </div>
          </div>
        </div>
      </section>


      {/* VIP & APP SECTION */}
      <section className="vip-app-section main-container fade-in relative">
        <div className="vip-content">
          <h2>JOIN CLEOPATRA VIP</h2>
          <p>Become part of the royal circle and<br/>unlock exclusive benefits.</p>
          <ul className="vip-benefits">
            <li>✦ Priority Access to New Arrivals</li>
            <li>✦ Exclusive Royal Discounts</li>
            <li>✦ Free Shipping Across Australia</li>
          </ul>
          <Link href="/vip" className="join-court-link">Join the Court</Link>
        </div>
        <div className="vip-visual">
          <div className="app-mockup">
            <div className="app-screen">
               <div className="app-header">CLEOPATRA ✦ VIP</div>
               <div className="app-card-visual">
                 <img src="/cleopatra-vip.png" alt="Queen Cleopatra VIP" className="vip-card-image" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
