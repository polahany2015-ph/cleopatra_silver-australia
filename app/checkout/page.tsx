"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { ShieldCheck, CreditCard } from "lucide-react";
import "./checkout.css";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, setLastOrder } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card"); // "card", "paypal", "afterpay", "zip", "express"
  
  // Card mock state
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVC, setCardCVC] = useState("");

  const handleOrderSubmission = (method: string) => {
    setIsProcessing(true);
    
    // Save order details for the success page
    const orderRef = 'ROYAL-' + Math.floor(100000 + Math.random() * 900000);
    setLastOrder({
      ref: orderRef,
      total: cartTotal,
      date: new Date().toLocaleDateString('en-AU'),
      items: cart.map(item => ({ name: item.name, quantity: item.quantity })),
      paymentMethod: method
    });

    setTimeout(() => {
      router.push("/checkout/success");
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === "card") {
      handleOrderSubmission("Credit Card");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-container main-container fade-in" style={{ textAlign: "center", padding: "6rem 1rem", minHeight: "60vh" }}>
        <div className="checkout-header-wrapper">
          <h1 className="checkout-title">YOUR ROYAL CART IS EMPTY</h1>
          <div className="title-decorator"></div>
        </div>
        <p style={{ color: "var(--color-sand)", opacity: 0.8, maxWidth: "500px", margin: "0 auto 2.5rem", fontSize: "1.1rem" }}>
          Please select your royal silver treasures from our collection before proceeding to checkout.
        </p>
        <button onClick={() => router.push("/shop")} className="btn-gold">
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-container main-container fade-in">
      <div className="checkout-header-wrapper">
        <h1 className="checkout-title">ROYAL CHECKOUT</h1>
        <div className="title-decorator"></div>
      </div>
      
      <div className="checkout-layout">
        <form className="checkout-form slide-up" onSubmit={handleSubmit}>
          
          <div className="form-section">
            <h2>SHIPPING TO AUSTRALIA</h2>
            <div className="shipping-badge">
              <span>✦ Pharaonic Silver Imports Region ✦</span>
            </div>
            <div className="form-row">
              <input type="text" placeholder="First Name" required />
              <input type="text" placeholder="Last Name" required />
            </div>
            <input type="text" placeholder="Australian Address" required />
            <div className="form-row">
              <input type="text" placeholder="City (e.g. Sydney, Melbourne)" required />
              <select required className="custom-select" defaultValue="NSW">
                <option value="NSW">New South Wales</option>
                <option value="VIC">Victoria</option>
                <option value="QLD">Queensland</option>
                <option value="WA">Western Australia</option>
                <option value="SA">South Australia</option>
                <option value="TAS">Tasmania</option>
                <option value="ACT">Australian Capital Territory</option>
                <option value="NT">Northern Territory</option>
              </select>
              <input type="text" placeholder="Postcode" required />
            </div>
            <input type="email" placeholder="Email Address" required />
            <input type="tel" placeholder="Phone Number" required />
          </div>

          <div className="form-section">
            <h2>PAYMENT METHOD</h2>
            
            {/* Tab Selector */}
            <div className="payment-selector">
              <button 
                type="button" 
                className={`payment-tab-btn ${paymentMethod === "card" ? "active" : ""}`}
                onClick={() => setPaymentMethod("card")}
              >
                <span className="payment-tab-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <rect x="2" y="5" width="20" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
                    <line x1="2" y1="10" x2="22" y2="10" stroke="currentColor" strokeWidth="2"/>
                    <rect x="5" y="14" width="3" height="2" rx="0.5" fill="currentColor"/>
                    <rect x="10" y="14" width="4" height="2" rx="0.5" fill="currentColor"/>
                  </svg>
                </span>
                <span>Card</span>
              </button>
              <button 
                type="button" 
                className={`payment-tab-btn ${paymentMethod === "paypal" ? "active" : ""}`}
                onClick={() => setPaymentMethod("paypal")}
              >
                <span className="payment-tab-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style={{ color: '#0079C1' }}>
                    <path d="M20.06 5.713c.12-1.071-.093-1.832-.702-2.526C18.628 2.356 17.312 2 15.626 2H10.734a.7.7 0 0 0-.691.59L8.005 15.509a.42.42 0 0 0 .415.486h2.756l-.202 1.28a.628.628 0 0 0 .62.726H14.14c.429 0 .793-.31.862-.731l.025-.13.48-3.043.03-.164.001-.007a.35.35 0 0 1 .348-.297h.38c1.266 0 2.425-.256 3.345-.91q.57-.403.993-1.005a4.94 4.94 0 0 0 .88-2.195c.242-1.246.13-2.356-.57-3.154a2.7 2.7 0 0 0-.76-.59l-.094-.061ZM12.543 10.82a.7.7 0 0 1 .321-.079H14.3c2.82 0 5.027-1.144 5.672-4.456l.003-.016q.326.186.548.438c.546.623.679 1.535.45 2.71-.272 1.397-.866 2.307-1.663 2.874-.802.57-1.842.815-3.043.815h-.38a.87.87 0 0 0-.863.734l-.03.164-.48 3.043-.024.13-.001.004a.35.35 0 0 1-.348.296h-2.192a.106.106 0 0 1-.105-.123l.208-1.32z" />
                  </svg>
                </span>
                <span>PayPal</span>
              </button>
              <button 
                type="button" 
                className={`payment-tab-btn ${paymentMethod === "afterpay" ? "active" : ""}`}
                onClick={() => setPaymentMethod("afterpay")}
              >
                <span className="payment-tab-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" style={{ color: '#A0ECD6' }}>
                    <path d="M13.236 4.924a2.21 2.21 0 0 1 1.15.299l4.457 2.557c1.495.857 1.495 3.013 0 3.87l-4.457 2.558c-1.488.854-3.342-.22-3.342-1.935v-.34a.441.441 0 0 0-.66-.383L6.287 13.9a.441.441 0 0 0 0 .765l4.096 2.35a.44.44 0 0 0 .661-.382v-.685c0-.333.36-.542.649-.376l1.041.597a.441.441 0 0 1 .222.383v.29c0 1.715-1.854 2.789-3.342 1.935L5.157 16.22c-1.495-.857-1.495-3.013 0-3.87l4.457-2.558c1.488-.854 3.342.22 3.342 1.935v.34c0 .34.366.551.66.383l4.097-2.35a.441.441 0 0 0 0-.765l-4.096-2.351a.441.441 0 0 0-.661.382v-.685c0 .333-.36.541-.649.375l-1.041-.597a.442.442 0 0 1-.222-.383v-.29c0-1.285 1.043-2.21 2.192-2.233z" />
                  </svg>
                </span>
                <span>Afterpay</span>
              </button>
              <button 
                type="button" 
                className={`payment-tab-btn ${paymentMethod === "zip" ? "active" : ""}`}
                onClick={() => setPaymentMethod("zip")}
              >
                <span className="payment-tab-icon">
                  <svg viewBox="0 0 32 14" width="28" height="12" fill="currentColor" style={{ color: '#AA8CF2' }}>
                    <path d="M1.5 2h5.5l-4.5 7h4.5v2h-6.5l4.5-7h-3.5zm9 0h2.5v9h-2.5zm0-2h2.5v1.5h-2.5zm6.5 4h5.5c1.8 0 3 1.2 3 3s-1.2 3-3 3h-3v3.5h-2.5zm2.5 4h3c.5 0 1-.3 1-.8s-.5-.7-1-.7h-3z" />
                  </svg>
                </span>
                <span>Zip Pay</span>
              </button>
              <button 
                type="button" 
                className={`payment-tab-btn ${paymentMethod === "express" ? "active" : ""}`}
                onClick={() => setPaymentMethod("express")}
              >
                <span className="payment-tab-icon">
                  <svg viewBox="0 0 36 15" width="28" height="12" fill="currentColor">
                    <path d="M4.3 9.4c0-.9.4-1.6 1.1-2.1-.8-.8-1.9-1.2-2.9-1.2-1.1 0-2.2.5-2.8.5-.6 0-1.5-.4-2.4-.4-1.2 0-2.2.7-2.8 1.8-1.2 2.1-.3 5.3.9 6.9.6.8 1.2 1.7 2.1 1.6.8 0 1.2-.5 2.2-.5 1 0 1.3.5 2.2.5.9 0 1.5-.8 2-1.6.7-.9.9-1.9.9-1.9-.1 0-1.9-.7-1.9-2.9zM2.8 5.6c.5-.6.8-1.4.7-2.2-.7.1-1.6.5-2.1 1.1-.4.5-.8 1.3-.7 2.1.8 0 1.6-.4 2.1-1z" transform="scale(0.8) translate(5, 1)"/>
                    <text x="12" y="12" fontFamily="-apple-system, sans-serif" fontWeight="700" fontSize="12">Pay</text>
                  </svg>
                </span>
                <span>Express</span>
              </button>
            </div>

            {/* Credit Card View */}
            {paymentMethod === "card" && (
              <div className="fade-in">
                <div className="payment-card-visual">
                  <div className="card-chip"></div>
                  <div className="card-logo"><CreditCard size={28} /> VISΛ</div>
                  <div className="card-number-display">
                    {cardNumber || "•••• •••• •••• ••••"}
                  </div>
                  <div className="card-details-display">
                    <div>
                      <span>Cardholder Name</span>
                      <p>{cardName || "YOUR NAME"}</p>
                    </div>
                    <div>
                      <span>Valid Thru</span>
                      <p>{cardExpiry || "MM/YY"}</p>
                    </div>
                  </div>
                </div>

                <div className="payment-inputs">
                  <input 
                    type="text" 
                    placeholder="Card Number" 
                    maxLength={19} 
                    required={paymentMethod === "card"}
                    onChange={(e) => setCardNumber(e.target.value)} 
                  />
                  <div className="form-row">
                    <input 
                      type="text" 
                      placeholder="Expiry (MM/YY)" 
                      maxLength={5} 
                      required={paymentMethod === "card"}
                      onChange={(e) => setCardExpiry(e.target.value)} 
                    />
                    <input 
                      type="password" 
                      placeholder="CVC" 
                      maxLength={4} 
                      required={paymentMethod === "card"}
                      onChange={(e) => setCardCVC(e.target.value)} 
                    />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Name on Card" 
                    required={paymentMethod === "card"}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())} 
                  />
                </div>

                <button type="submit" className="btn-gold submit-btn" disabled={isProcessing} style={{ marginTop: "1rem" }}>
                  {isProcessing ? "PROCESSING ROYAL TRANSACTION..." : `PAY $${cartTotal.toFixed(2)} AUD`}
                </button>
                <div style={{ textAlign: "center", marginTop: "1rem", fontSize: "0.85rem", color: "var(--color-sand)", opacity: 0.8 }}>
                  Funds securely transferred to Cleopatra (ABN: 61 147 427 934)
                </div>
              </div>
            )}

            {/* PayPal View */}
            {paymentMethod === "paypal" && (
              <div className="alternative-payment-view">
                <h3>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style={{ color: '#0079C1', display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }}>
                    <path d="M20.06 5.713c.12-1.071-.093-1.832-.702-2.526C18.628 2.356 17.312 2 15.626 2H10.734a.7.7 0 0 0-.691.59L8.005 15.509a.42.42 0 0 0 .415.486h2.756l-.202 1.28a.628.628 0 0 0 .62.726H14.14c.429 0 .793-.31.862-.731l.025-.13.48-3.043.03-.164.001-.007a.35.35 0 0 1 .348-.297h.38c1.266 0 2.425-.256 3.345-.91q.57-.403.993-1.005a4.94 4.94 0 0 0 .88-2.195c.242-1.246.13-2.356-.57-3.154a2.7 2.7 0 0 0-.76-.59l-.094-.061ZM12.543 10.82a.7.7 0 0 1 .321-.079H14.3c2.82 0 5.027-1.144 5.672-4.456l.003-.016q.326.186.548.438c.546.623.679 1.535.45 2.71-.272 1.397-.866 2.307-1.663 2.874-.802.57-1.842.815-3.043.815h-.38a.87.87 0 0 0-.863.734l-.03.164-.48 3.043-.024.13-.001.004a.35.35 0 0 1-.348.296h-2.192a.106.106 0 0 1-.105-.123l.208-1.32z" />
                  </svg>
                  PayPal Express Checkout
                </h3>
                <p>
                  Secure one-click checkout using your PayPal balance, linked bank account, or credit cards in Australia.
                </p>
                <button 
                  type="button" 
                  className="paypal-sim-btn" 
                  disabled={isProcessing}
                  onClick={() => handleOrderSubmission("PayPal")}
                >
                  {isProcessing ? (
                    "PROCESSING PAYPAL..."
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ verticalAlign: 'middle', marginRight: '6px' }}>
                        <path d="M20.06 5.713c.12-1.071-.093-1.832-.702-2.526C18.628 2.356 17.312 2 15.626 2H10.734a.7.7 0 0 0-.691.59L8.005 15.509a.42.42 0 0 0 .415.486h2.756l-.202 1.28a.628.628 0 0 0 .62.726H14.14c.429 0 .793-.31.862-.731l.025-.13.48-3.043.03-.164.001-.007a.35.35 0 0 1 .348-.297h.38c1.266 0 2.425-.256 3.345-.91q.57-.403.993-1.005a4.94 4.94 0 0 0 .88-2.195c.242-1.246.13-2.356-.57-3.154a2.7 2.7 0 0 0-.76-.59l-.094-.061ZM12.543 10.82a.7.7 0 0 1 .321-.079H14.3c2.82 0 5.027-1.144 5.672-4.456l.003-.016q.326.186.548.438c.546.623.679 1.535.45 2.71-.272 1.397-.866 2.307-1.663 2.874-.802.57-1.842.815-3.043.815h-.38a.87.87 0 0 0-.863.734l-.03.164-.48 3.043-.024.13-.001.004a.35.35 0 0 1-.348.296h-2.192a.106.106 0 0 1-.105-.123l.208-1.32z" />
                      </svg>
                      Pay with PayPal
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Afterpay View */}
            {paymentMethod === "afterpay" && (
              <div className="alternative-payment-view">
                <h3>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" style={{ color: '#A0ECD6', display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }}>
                    <path d="M13.236 4.924a2.21 2.21 0 0 1 1.15.299l4.457 2.557c1.495.857 1.495 3.013 0 3.87l-4.457 2.558c-1.488.854-3.342-.22-3.342-1.935v-.34a.441.441 0 0 0-.66-.383L6.287 13.9a.441.441 0 0 0 0 .765l4.096 2.35a.44.44 0 0 0 .661-.382v-.685c0-.333.36-.542.649-.376l1.041.597a.441.441 0 0 1 .222.383v.29c0 1.715-1.854 2.789-3.342 1.935L5.157 16.22c-1.495-.857-1.495-3.013 0-3.87l4.457-2.558c1.488-.854 3.342.22 3.342 1.935v.34c0 .34.366.551.66.383l4.097-2.35a.441.441 0 0 0 0-.765l-4.096-2.351a.441.441 0 0 0-.661.382v-.685c0 .333-.36.541-.649.375l-1.041-.597a.442.442 0 0 1-.222-.383v-.29c0-1.285 1.043-2.21 2.192-2.233z" />
                  </svg>
                  Afterpay Instalments
                </h3>
                <p>
                  Pay in 4 interest-free fortnightly instalments of <strong>${(cartTotal / 4).toFixed(2)} AUD</strong>. 
                  Get your Pharaonic silver jewellery immediately!
                </p>
                <button 
                  type="button" 
                  className="afterpay-sim-btn" 
                  disabled={isProcessing}
                  onClick={() => handleOrderSubmission("Afterpay")}
                >
                  {isProcessing ? (
                    "PROCESSING AFTERPAY..."
                  ) : (
                    <>
                      <span>Pay with </span>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ verticalAlign: 'middle', marginLeft: '4px' }}>
                        <path d="M13.236 4.924a2.21 2.21 0 0 1 1.15.299l4.457 2.557c1.495.857 1.495 3.013 0 3.87l-4.457 2.558c-1.488.854-3.342-.22-3.342-1.935v-.34a.441.441 0 0 0-.66-.383L6.287 13.9a.441.441 0 0 0 0 .765l4.096 2.35a.44.44 0 0 0 .661-.382v-.685c0-.333.36-.542.649-.376l1.041.597a.441.441 0 0 1 .222.383v.29c0 1.715-1.854 2.789-3.342 1.935L5.157 16.22c-1.495-.857-1.495-3.013 0-3.87l4.457-2.558c1.488-.854 3.342.22 3.342 1.935v.34c0 .34.366.551.66.383l4.097-2.35a.441.441 0 0 0 0-.765l-4.096-2.351a.441.441 0 0 0-.661.382v-.685c0 .333-.36.541-.649.375l-1.041-.597a.442.442 0 0 1-.222-.383v-.29c0-1.285 1.043-2.21 2.192-2.233z" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Zip View */}
            {paymentMethod === "zip" && (
              <div className="alternative-payment-view">
                <h3>
                  <svg viewBox="0 0 32 14" width="28" height="12" fill="currentColor" style={{ color: '#AA8CF2', display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }}>
                    <path d="M1.5 2h5.5l-4.5 7h4.5v2h-6.5l4.5-7h-3.5zm9 0h2.5v9h-2.5zm0-2h2.5v1.5h-2.5zm6.5 4h5.5c1.8 0 3 1.2 3 3s-1.2 3-3 3h-3v3.5h-2.5zm2.5 4h3c.5 0 1-.3 1-.8s-.5-.7-1-.7h-3z" />
                  </svg>
                  Zip Pay Checkout
                </h3>
                <p>
                  Buy now and pay later. Flexible interest-free weekly or monthly repayments made directly from your Australian account.
                </p>
                <button 
                  type="button" 
                  className="zip-sim-btn" 
                  disabled={isProcessing}
                  onClick={() => handleOrderSubmission("Zip Pay")}
                >
                  {isProcessing ? (
                    "PROCESSING ZIP PAY..."
                  ) : (
                    <>
                      <span>Pay with </span>
                      <svg viewBox="0 0 32 14" width="28" height="12" fill="currentColor" style={{ verticalAlign: 'middle', marginLeft: '4px' }}>
                        <path d="M1.5 2h5.5l-4.5 7h4.5v2h-6.5l4.5-7h-3.5zm9 0h2.5v9h-2.5zm0-2h2.5v1.5h-2.5zm6.5 4h5.5c1.8 0 3 1.2 3 3s-1.2 3-3 3h-3v3.5h-2.5zm2.5 4h3c.5 0 1-.3 1-.8s-.5-.7-1-.7h-3z" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Express Pay View */}
            {paymentMethod === "express" && (
              <div className="alternative-payment-view">
                <h3>📱 Express Digital Wallets</h3>
                <p>
                  Instant checkout using secure credentials stored in your Apple or Android device&apos;s wallet.
                </p>
                <div className="express-pay-buttons">
                  <button 
                    type="button" 
                    className="apple-pay-sim-btn" 
                    disabled={isProcessing}
                    onClick={() => handleOrderSubmission("Apple Pay")}
                  >
                    {isProcessing ? (
                      "PROCESSING APPLE PAY..."
                    ) : (
                      <>
                        <svg viewBox="0 0 36 15" width="28" height="12" fill="currentColor" style={{ verticalAlign: 'middle', marginRight: '4px' }}>
                          <path d="M4.3 9.4c0-.9.4-1.6 1.1-2.1-.8-.8-1.9-1.2-2.9-1.2-1.1 0-2.2.5-2.8.5-.6 0-1.5-.4-2.4-.4-1.2 0-2.2.7-2.8 1.8-1.2 2.1-.3 5.3.9 6.9.6.8 1.2 1.7 2.1 1.6.8 0 1.2-.5 2.2-.5 1 0 1.3.5 2.2.5.9 0 1.5-.8 2-1.6.7-.9.9-1.9.9-1.9-.1 0-1.9-.7-1.9-2.9zM2.8 5.6c.5-.6.8-1.4.7-2.2-.7.1-1.6.5-2.1 1.1-.4.5-.8 1.3-.7 2.1.8 0 1.6-.4 2.1-1z" transform="scale(0.8) translate(5, 1)"/>
                          <text x="12" y="12" fontFamily="-apple-system, sans-serif" fontWeight="700" fontSize="12">Pay</text>
                        </svg>
                      </>
                    )}
                  </button>
                  <button 
                    type="button" 
                    className="google-pay-sim-btn" 
                    disabled={isProcessing}
                    onClick={() => handleOrderSubmission("Google Pay")}
                  >
                    {isProcessing ? (
                      "PROCESSING GOOGLE PAY..."
                    ) : (
                      <span style={{ fontFamily: 'Product Sans, Google Sans, sans-serif', fontWeight: 'bold' }}>Google Pay</span>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>

        <div className="checkout-summary slide-up" style={{ animationDelay: '0.2s' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <img 
              src="/eye_of_horus.png" 
              alt="Eye of Horus" 
              style={{ 
                width: '140px', 
                opacity: 0.95, 
                filter: 'drop-shadow(0 0 12px rgba(212, 175, 55, 0.35))',
                objectFit: 'contain'
              }} 
            />
          </div>
          <h2>ORDER CONTEXT</h2>
          <div className="summary-details">
             <p className="total-display">Total to Pay: <span>${cartTotal.toFixed(2)} AUD</span></p>
             <div className="summary-divider"></div>
             <div className="trust-badges">
               <p><ShieldCheck size={18} className="shield-icon" /> 256-Bit Financial Encryption</p>
               <p><ShieldCheck size={18} className="shield-icon" /> Authentic Silver Sourcing</p>
               <p><ShieldCheck size={18} className="shield-icon" /> Insured Delivery to Australia</p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
