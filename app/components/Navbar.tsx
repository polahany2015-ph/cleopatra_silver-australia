"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, User, Search } from "lucide-react";
import { useCart } from "../context/CartContext";
import { ALL_PRODUCTS } from "../../lib/products";
import SearchComponent from "../../components/ui/animated-glowing-search-bar";
import "./Navbar.css";

const Navbar = () => {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="announcement-bar">
          <span className="announcement-text">
            ✦ Luxury Egyptian Silver Jewelry In Australia | Free Nationwide Delivery ✦
          </span>
        </div>
        <div className="nav-container">
          
          {/* Mobile Menu Toggle */}
          <button 
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Links - Left side generally, but now we'll keep them spaced */}
          <div className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop Collection</Link>
            <Link href="/vip" onClick={() => setIsMobileMenuOpen(false)}>VIP Rewards</Link>
            <Link href="/story" onClick={() => setIsMobileMenuOpen(false)}>Brand Story</Link>
            <Link href="/reviews" onClick={() => setIsMobileMenuOpen(false)}>Reviews</Link>
          </div>

          {/* Small Scrolled Logo for Desktop, Default for Mobile */}
          <Link href="/" className={`nav-brand-small ${!isScrolled ? "hide-on-desktop" : ""}`}>
            <img src="/logo.png" alt="CLEOPATRA Logo" className="small-logo-img" />
            <span className="small-logo-text">CLEOPATRA</span>
          </Link>

          {/* Icons */}
          <div className="nav-icons">
            <SearchComponent onClick={() => setIsSearchOpen(true)} />

            <Link href="/vip" className="icon-link" aria-label="VIP Account">
              <User size={21} />
              <span className="icon-tooltip">Account</span>
            </Link>
            <Link href="/cart" className="icon-link cart-icon-wrapper" aria-label="Shopping Cart">
              <ShoppingBag size={21} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              <span className="icon-tooltip">Cart</span>
            </Link>
          </div>
        </div>

        {/* Big Logo Under the Links Container */}
        <div className={`nav-bottom-brand ${isScrolled ? "hidden" : ""}`}>
          <Link href="/" className="big-logo-link">
            <img src="/logo.png" alt="CLEOPATRA Logo" className="big-logo-img" />
            <span className="big-logo-text">CLEOPATRA</span>
          </Link>
        </div>
      </nav>

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="search-modal-overlay fade-in" onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}>
          <div className="search-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-search-btn" onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}>
              <X size={28} />
            </button>
            <h2 className="search-title">FIND YOUR TREASURE</h2>
            <div className="search-input-wrapper">
              <Search size={22} className="search-input-icon" />
              <input 
                type="text" 
                placeholder="Search the Royal Collection..." 
                autoFocus 
                className="search-input" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {searchQuery.trim() !== "" ? (
              <div className="search-results-list">
                {ALL_PRODUCTS.filter(p =>
                  p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  p.category.toLowerCase().includes(searchQuery.toLowerCase())
                ).slice(0, 5).length > 0 ? (
                  ALL_PRODUCTS.filter(p =>
                    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.category.toLowerCase().includes(searchQuery.toLowerCase())
                  ).slice(0, 5).map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      className="search-result-item"
                      onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                    >
                      <img src={product.image} alt={product.name} className="search-result-img" />
                      <div className="search-result-info">
                        <h4 className="search-result-name">{product.name}</h4>
                        <div className="search-result-meta">
                          <span>{product.category}</span>
                          <span className="search-result-price">${product.price} AUD</span>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="search-no-results">No royal treasures found matching &ldquo;{searchQuery}&rdquo;</p>
                )}
              </div>
            ) : (
              <p className="search-suggest">
                Popular:{" "}
                <span className="suggest-link" style={{ color: "var(--color-gold)", cursor: "pointer", textDecoration: "underline", margin: "0 4px" }} onClick={() => setSearchQuery("Ankh")}>Ankh</span> |{" "}
                <span className="suggest-link" style={{ color: "var(--color-gold)", cursor: "pointer", textDecoration: "underline", margin: "0 4px" }} onClick={() => setSearchQuery("Lotus")}>Lotus</span> |{" "}
                <span className="suggest-link" style={{ color: "var(--color-gold)", cursor: "pointer", textDecoration: "underline", margin: "0 4px" }} onClick={() => setSearchQuery("Scarab")}>Scarab</span>
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
