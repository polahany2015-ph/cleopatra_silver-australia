"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { Trash2, ShoppingBag, ShieldCheck } from "lucide-react";
import "./cart.css";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-empty-container main-container fade-in">
        {/* Animated Pharaonic Background */}
        <div className="cart-bg-animation"></div>

        <div className="empty-icon-wrapper">
          <ShoppingBag size={80} color="#d4af37" />
        </div>
        <h2>Your Royal Cart is Empty</h2>
        <p>Discover our legendary Pharaonic Silver collection and rule your beauty.</p>
        <Link href="/shop" className="btn-gold-pill">Explore Collection</Link>
      </div>
    );
  }

  return (
    <div className="cart-container main-container fade-in">
      {/* Animated Pharaonic Background */}
      <div className="cart-bg-animation"></div>


      <div className="cart-header-wrapper">
        <h1 className="cart-title">YOUR ROYAL CART</h1>
        <div className="title-decorator"></div>
      </div>
      
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item slide-up">
              <div className="cart-item-image-wrapper">
                <img src={item.image} alt={item.name} className="cart-item-image" onError={(e) => {
                     (e.target as HTMLImageElement).src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
                     (e.target as HTMLImageElement).className = 'cart-item-image fallback-silver-img';
                  }} />
              </div>
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-price">${item.price.toFixed(2)} AUD</p>
                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button 
                    className="remove-btn" 
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} style={{marginRight: '6px'}}/> Remove
                  </button>
                </div>
              </div>
              <div className="cart-item-total">
                <p>${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary slide-up" style={{ animationDelay: '0.2s' }}>
          <h2>ORDER SUMMARY</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)} AUD</span>
          </div>
          <div className="summary-row">
            <span>Shipping to Australia</span>
            <span className="highlight-gold">Complimentary</span>
          </div>
          <div className="summary-row">
            <span>Taxes</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row grand-total">
            <span>Estimated Total</span>
            <span>${cartTotal.toFixed(2)} AUD</span>
          </div>
          
          <Link href="/checkout" className="checkout-cartouche-btn">
            <span className="checkout-cartouche-text">Proceed to Checkout</span>
          </Link>
          
          <div className="secure-checkout">
            <ShieldCheck size={18} className="shield-icon" />
            <p>Secure Encrypted Checkout</p>
          </div>
        </div>
      </div>
    </div>
  );
}
