"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function CheckoutSuccessPage() {
  const { clearCart, lastOrder } = useCart();

  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="main-container fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', gap: '2rem', padding: '4rem 1rem' }}>
      <CheckCircle size={80} color="var(--color-gold)" className="slide-up" />
      <h1 className="slide-up" style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', margin: 0, textShadow: 'var(--glow-gold)' }}>Royal Order Confirmed</h1>
      
      {lastOrder && (
        <div className="slide-up" style={{ background: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.2)', padding: '2rem', borderRadius: '8px', width: '100%', maxWidth: '500px', textAlign: 'left', marginTop: '1rem' }}>
          <h2 style={{ color: 'var(--color-gold)', marginBottom: '1.5rem', borderBottom: '1px solid rgba(212, 175, 55, 0.2)', paddingBottom: '0.5rem' }}>Order Details</h2>
          <p style={{ margin: '0.5rem 0' }}><strong>Reference:</strong> {lastOrder.ref}</p>
          <p style={{ margin: '0.5rem 0' }}><strong>Date:</strong> {lastOrder.date}</p>
          <p style={{ margin: '0.5rem 0' }}><strong>Total Paid:</strong> ${lastOrder.total.toFixed(2)} AUD</p>
          {lastOrder.paymentMethod && (
            <p style={{ margin: '0.5rem 0' }}><strong>Payment Method:</strong> {lastOrder.paymentMethod}</p>
          )}
          <p style={{ margin: '0.5rem 0' }}><strong>Merchant ABN:</strong> 61 147 427 934</p>
          <div style={{ marginTop: '1.5rem' }}>
            <strong>Items:</strong>
            <ul style={{ listStyleType: 'none', padding: 0, marginTop: '0.5rem' }}>
              {lastOrder.items.map((item: { name: string; quantity: number }, index: number) => (
                <li key={index} style={{ padding: '0.5rem 0', borderBottom: '1px dotted rgba(212, 175, 55, 0.2)' }}>
                  {item.quantity}x {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <p className="slide-up" style={{ fontSize: '1.2rem', color: 'var(--color-sand)', opacity: 0.8, maxWidth: '600px', marginTop: '1rem' }}>
        Thank you, your majesty. Your luxurious silver pieces are being prepared in our vaults and will be dispatched via royal courier shortly.
      </p>
      
      <div className="slide-up" style={{ animationDelay: '0.3s', marginTop: '1rem' }}>
        <Link href="/" className="btn-gold">Return to Palace</Link>
      </div>
    </div>
  );
}
