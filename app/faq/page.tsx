"use client";

import React, { useState } from "react";
import Link from "next/link";
import "./faq.css";

const CATEGORIES = ["General", "Shipping & Delivery", "Returns & Warranty", "Silver Care", "Sizing Guide"];

const FAQS: Record<string, { q: string; a: string }[]> = {
  "General": [
    {
      q: "Where do your products come from?",
      a: "All our silver pieces are handcrafted by master silversmiths in Cairo and Luxor, Egypt. Each item is hall-marked with a 925 sterling silver guarantee and shipped directly to Australia.",
    },
    {
      q: "Are your products genuinely 925 sterling silver?",
      a: "Absolutely. Every piece ships with a Certificate of Authenticity and is stamped with the 925 hallmark. We work exclusively with registered Egyptian silver workshops.",
    },
    {
      q: "Can I get custom engraving?",
      a: "Gold tier VIP members receive free engraving on all orders. Non-VIP customers can add engraving for $15 per item at checkout.",
    },
    {
      q: "Do you offer gift wrapping?",
      a: "All orders automatically arrive in our signature luxury gift box with a ribbon closure — perfect for gifting. Free personalised message cards are available on request.",
    }
  ],
  "Shipping & Delivery": [
    {
      q: "Do you offer free shipping to Australia?",
      a: "Yes! We offer complimentary insured shipping to all states and territories across Australia on every order, no minimum spend required.",
    },
    {
      q: "How long does delivery take?",
      a: "Standard delivery to major Australian cities takes 5–10 business days. Express shipping (3–5 business days) is available at checkout for a small additional fee.",
    },
    {
      q: "How do I track my order?",
      a: "Once your order dispatches from our local Australian fulfillment center, you will receive an email with a tracking link.",
    }
  ],
  "Returns & Warranty": [
    {
      q: "Can I return or exchange an item?",
      a: "Yes. We offer a 30-day return policy on all unworn, undamaged items in their original packaging. Please visit our Shipping & Returns page for full details.",
    },
    {
      q: "Do your products come with a warranty?",
      a: "Yes, all our silver jewellery is covered by a 12-month warranty against manufacturing defects. This does not cover natural oxidation or normal wear and tear.",
    }
  ],
  "Silver Care": [
    {
      q: "How do I care for my silver jewellery?",
      a: "Store in the included anti-tarnish pouch, avoid contact with perfumes and chemicals, and polish regularly with a silver cloth. With proper care your piece will last a lifetime.",
    },
    {
      q: "Will my silver tarnish?",
      a: "All genuine 925 sterling silver naturally oxidises over time when exposed to air and moisture. This is a natural characteristic of real silver and can be easily cleaned with a polishing cloth.",
    }
  ]
};

export default function FaqPage() {
  const [activeTab, setActiveTab] = useState("General");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-page main-container fade-in">
      <div className="faq-header">
        <img src="/deco-wings.png" alt="" className="faq-wings" />
        <h1>INFORMATION CENTRE</h1>
        <div className="title-decorator" />
        <p>Everything you need to know about Cleopatra Silver</p>
      </div>

      <div className="faq-tabs">
        {CATEGORIES.map(category => (
          <button 
            key={category} 
            className={`faq-tab ${activeTab === category ? "active" : ""}`}
            onClick={() => {
              setActiveTab(category);
              setOpenIndex(null);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="faq-content-wrapper">
        {activeTab === "Sizing Guide" ? (
          <div className="sizing-guide slide-up">
            <h2>Ring Sizing Guide</h2>
            <p>Use the chart below to find your perfect fit. We use standard Australian/UK alphabet sizing.</p>
            <div className="sizing-table-wrapper">
              <table className="sizing-table">
              <thead>
                <tr>
                  <th>AU/UK Size</th>
                  <th>US Size</th>
                  <th>Inside Diameter (mm)</th>
                  <th>Inside Circumference (mm)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>J</td><td>4 5/8</td><td>15.5</td><td>48.7</td></tr>
                <tr><td>K</td><td>5 1/8</td><td>15.9</td><td>50.0</td></tr>
                <tr><td>L</td><td>5 1/2</td><td>16.3</td><td>51.2</td></tr>
                <tr><td>M</td><td>6</td><td>16.7</td><td>52.5</td></tr>
                <tr><td>N</td><td>6 1/2</td><td>17.1</td><td>53.8</td></tr>
                <tr><td>O</td><td>7</td><td>17.5</td><td>55.1</td></tr>
                <tr><td>P</td><td>7 1/2</td><td>17.9</td><td>56.3</td></tr>
                <tr><td>Q</td><td>8</td><td>18.3</td><td>57.6</td></tr>
              </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="faq-list">
            {FAQS[activeTab]?.map((item, idx) => (
              <div
                key={idx}
                className={`faq-item slide-up ${openIndex === idx ? "open" : ""}`}
                style={{ animationDelay: `${idx * 0.1}s` }}
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <div className="faq-question">
                  <span>{item.q}</span>
                  <span className="faq-toggle">{openIndex === idx ? "−" : "+"}</span>
                </div>
                {openIndex === idx && (
                  <div className="faq-answer slide-up">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="faq-cta">
        <p>Still have a question?</p>
        <Link href="/contact" className="btn-outline">
          Contact Us
        </Link>
      </div>
    </div>
  );
}
