import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import "./shipping.css";

export const metadata: Metadata = {
  title: "Shipping & Returns | CLEOPATRA",
  description: "Cleopatra shipping, delivery, and returns policy for Australia.",
};

export default function ShippingPage() {
  return (
    <div className="shipping-page main-container fade-in">
      <div className="shipping-header">
        <img src="/deco-wings.png" alt="" className="shipping-wings" />
        <h1>SHIPPING & RETURNS</h1>
        <div className="title-decorator" />
        <p>Royal delivery, guaranteed</p>
      </div>

      <div className="shipping-content">
        <section className="shipping-section slide-up">
          <h2>✦ Free Shipping</h2>
          <p>
            All orders include complimentary insured shipping to any address
            within Australia. No minimum spend required.
          </p>
        </section>
        <section className="shipping-section slide-up">
          <h2>✦ Delivery Times</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="shipping-table">
              <thead>
                <tr>
                  <th>Shipping Method</th>
                  <th>Estimated Time</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Standard (Insured)</td>
                  <td>5–10 Business Days</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td>Express</td>
                  <td>3–5 Business Days</td>
                  <td>$9.95</td>
                </tr>
                <tr>
                  <td>Same-Day (Sydney CBD)</td>
                  <td>Same Day (order before 11am)</td>
                  <td>$29.95</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="shipping-section slide-up">
          <h2>✦ 30-Day Returns</h2>
          <p>
            We want you to love your purchase. If for any reason you&apos;re not
            completely satisfied, return your unworn item in original packaging
            within 30 days of receipt for a full refund or exchange.
          </p>
          <p>
            To initiate a return, email us at{" "}
            <a href="mailto:cleopatra.silveraustralia@gmail.com">cleopatra.silveraustralia@gmail.com</a>{" "}
            with your order number and reason.
          </p>
        </section>
        <section className="shipping-section slide-up">
          <h2>✦ International Shipping</h2>
          <p>
            We currently ship to Australia only. International shipping will be
            available in late 2026 — join our{" "}
            <Link href="/vip">VIP list</Link> to be notified first.
          </p>
        </section>
      </div>
    </div>
  );
}
