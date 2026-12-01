import React from "react";
import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content main-container">
        <div className="footer-brand">
          <h2>CLEOPATRA</h2>
          <p>Rule Your Beauty.</p>
          <div className="social-icons">
            <a href="https://www.instagram.com/cleopatra_silver/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter /></a>
          </div>
        </div>

        <div className="footer-center-art">
          <img src="/egypt_original.jpg" alt="Ancient Egyptian Nile Skyline" className="footer-landscape" />
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h3>Shop</h3>
            <Link href="/shop">All Jewellery</Link>
            <Link href="/shop?category=Collectibles">Silver Collectibles</Link>
            <Link href="/shop?category=Gift Sets">Luxury Gift Sets</Link>
          </div>
          <div className="footer-column">
            <h3>Brand</h3>
            <Link href="/story">Our Story</Link>
            <Link href="/vip">VIP Rewards</Link>
            <Link href="/careers">Careers</Link>
          </div>
          <div className="footer-column">
            <h3>Help</h3>
            <Link href="/faq">FAQ</Link>
            <Link href="/shipping">Shipping & Returns</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>

      <div className="cartouches-row">
        {[...Array(5)].map((_, i) => (
          <React.Fragment key={i}>
            <div className="cartouche pos-1"></div>
            <div className="cartouche pos-2"></div>
            <div className="cartouche pos-3"></div>
            <div className="cartouche pos-4"></div>
            <div className="cartouche pos-5"></div>
            <div className="cartouche pos-6"></div>
          </React.Fragment>
        ))}
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CLEOPATRA Luxury Silver. All rights reserved.</p>
        <p className="legal-abn">ABN: 61 147 427 934 | Sydney, Australia</p>
      </div>
    </footer>
  );
};

export default Footer;
