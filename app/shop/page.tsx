"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { ALL_PRODUCTS, Product } from "../../lib/products";
import { ShoppingBag, Filter, Star } from "lucide-react";
import "./shop.css";

const CATEGORIES = ["All", "Jewellery", "Collectibles", "Gift Sets"];

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryParam = searchParams.get("category");
  const activeCategory =
    categoryParam && CATEGORIES.includes(categoryParam) ? categoryParam : "All";
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState("featured");
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleCategoryChange = (cat: string) => {
    if (cat === "All") {
      router.replace("/shop", { scroll: false });
    } else {
      router.replace(`/shop?category=${encodeURIComponent(cat)}`, { scroll: false });
    }
  };

  // 1. Filter
  let filtered =
    activeCategory === "All"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((p) => p.category === activeCategory);

  // 2. Sort
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "newest") return b.id > a.id ? -1 : 1; // dummy newest logic based on ID string
    return 0; // featured defaults to original order
  });

  const handleAdd = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="shop-page main-container fade-in">
      {/* Header */}
      <div className="shop-header">
        <img src="/royal-wings-new.png" alt="Royal Wings" className="shop-header-wings" />
        <h1 className="shop-title">Royal Collection</h1>
        <p className="shop-subtitle">
          Handcrafted Pharaonic Silver — From Egypt to Australia
        </p>
        <div className="shop-video-container fade-in">
          <img 
            src="/assets/pharaoh_woman.jpg" 
            alt="Pharaoh Woman" 
            className="shop-featured-image"
          />
        </div>
      </div>

      {/* Filter and Sort Bar */}
      <div className="shop-filter-bar">
        <div className="shop-filters-left">
          <Filter size={18} className="filter-icon" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="shop-sort-right">
           <span className="product-count">{filtered.length} Products</span>
           <select 
             className="sort-dropdown" 
             value={sortBy} 
             onChange={(e) => setSortBy(e.target.value)}
           >
             <option value="featured">Sort by: Featured</option>
             <option value="price-low">Price: Low to High</option>
             <option value="price-high">Price: High to Low</option>
             <option value="newest">Newest Arrivals</option>
           </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="shop-products-grid">
        {filtered.map((product) => (
          <div key={product.id} className="shop-product-card slide-up">
            <Link href={`/product/${product.id}`} className="shop-card-image-link">
              <div className="shop-card-image-wrapper">
                {product.tag && (
                  <span className="shop-card-tag">{product.tag}</span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="shop-card-image"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="shop-card-overlay">
                  <span>View Details</span>
                </div>
              </div>
            </Link>
            <div className="shop-card-info">
              <Link href={`/product/${product.id}`}>
                <h3 className="shop-card-name">{product.name}</h3>
              </Link>
              <div className="shop-card-rating" style={{ display: 'flex', alignItems: 'center', gap: '4px', margin: '4px 0' }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    fill={i < Math.floor(product.rating) ? "var(--color-gold)" : "none"}
                    color="var(--color-gold)"
                  />
                ))}
                <span style={{ fontSize: '10px', color: 'var(--color-sand)', opacity: 0.7 }}>({product.reviews})</span>
              </div>
              <p className="shop-card-category">{product.category}</p>
              <div className="shop-card-footer">
                <span className="shop-card-price">${product.price} AUD</span>
                <button
                  className={`shop-add-btn ${addedId === product.id ? "added" : ""}`}
                  onClick={() => handleAdd(product)}
                >
                  {addedId === product.id ? (
                    "✓ Added"
                  ) : (
                    <>
                      <ShoppingBag size={14} />
                      Add
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="shop-empty">
          <p>No products in this category yet — check back soon!</p>
        </div>
      )}

      {/* Trust Bar */}
      <div className="shop-trust-bar fade-in">
        <div className="trust-item">✦ Free Shipping in Australia</div>
        <div className="trust-item">✦ Authentic 925 Silver</div>
        <div className="trust-item">✦ Secure Encrypted Checkout</div>
        <div className="trust-item">✦ Certificate of Authenticity</div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="shop-page main-container fade-in" style={{ minHeight: '60vh', textAlign: 'center', paddingTop: '5rem' }}>Loading Royal Collection...</div>}>
      <ShopContent />
    </Suspense>
  );
}
