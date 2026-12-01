"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Crown, Star, Gift, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { ParticleAnimation } from "../../components/ui/particle-animation";
import "./vip.css";

const TIERS = [
  {
    name: "Silver",
    icon: <img src="/assets/alexandria_1.jpg" alt="Alexandria Silver" className="tier-badge-img" />,
    spend: "$0 – $199",
    perks: ["Early Access to New Arrivals", "Birthday Bonus"],
    color: "#C0C0C0",
  },
  {
    name: "Gold",
    icon: <img src="/assets/alexandria_3.jpg" alt="Alexandria Gold" className="tier-badge-img" />,
    spend: "$200 – $499",
    perks: [
      "All Silver Benefits",
      "10% Loyalty Discount",
      "Free Engraving on Orders",
    ],
    color: "#D4AF37",
    featured: true,
  },
  {
    name: "Pharaoh",
    icon: <img src="/assets/alexandria_4.jpg" alt="Alexandria Pharaoh" className="tier-badge-img" />,
    spend: "$500+",
    perks: [
      "All Gold Benefits",
      "Personal Stylist Consultation",
      "20% Loyalty Discount",
      "Exclusive Limited Drops",
    ],
    color: "#E8C84A",
  },
];

const BENEFITS = [
  { icon: Star, title: "Exclusive Discounts", desc: "Up to 20% off all orders the more you spend." },
  { icon: Gift, title: "Birthday Gifts", desc: "A complimentary silver gift delivered to you every year." },
  { icon: Truck, title: "Priority Shipping", desc: "Your orders are packed and dispatched first." },
  { icon: Sparkles, title: "Early Access", desc: "Shop new arrivals before the general public." },
  { icon: ShieldCheck, title: "VIP Support", desc: "Dedicated royal concierge support for all members." },
  { icon: Crown, title: "Exclusive Drops", desc: "Limited-edition pieces available only to Pharaoh members." },
];

export default function VipPage() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setJoined(true);
    }
  };

  return (
    <div className="vip-page fade-in">
      {/* Decorative Side Image */}
      <img
        src="/assets/cleopatra_side.png"
        alt="Cleopatra Side Profile"
        className="vip-side-image"
      />

      {/* Hero */}
      <section className="vip-hero relative">
        <ParticleAnimation />
        <div className="vip-hero-overlay z-[5]" />

        {/* Text centered at exact same point as the particle circle center (canvas width/2, height/2) */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none slide-up">
          <h1 className="m-0 text-center">CLEOPATRA VIP</h1>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="vip-benefits-section main-container">
        {/* Join the Royal Court - Handwritten style */}
        <div className="w-full text-center mb-12 slide-up" style={{ animationDelay: '0.2s', marginTop: '-2rem' }}>
          <p className="m-0 text-center px-4" style={{ fontFamily: 'var(--font-vibes), cursive', color: 'var(--color-sand)', fontSize: 'clamp(1.85rem, 6vw, 2.8rem)', lineHeight: 1.3 }}>
            Join the Royal Court. Unlock Legendary Rewards.
          </p>
        </div>

        <div className="section-title-wrapper">
          <h2 className="section-title">ROYAL PRIVILEGES</h2>
          <div className="title-decorator" />
        </div>
        <div className="vip-benefits-grid">
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="vip-benefit-card hover-glow">
                <div className="vip-benefit-icon">
                  <Icon size={32} />
                </div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tier Cards */}
      <section className="vip-tiers-section main-container">
        <div className="vip-decoration-wrapper">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="silver-sparkle" style={{ '--i': i } as React.CSSProperties}></div>
          ))}
          <img src="/vip-decor.png" alt="Royal VIP Decor" className="vip-decor-image hover-glow" />
        </div>
        <div className="section-title-wrapper">
          <h2 className="section-title">MEMBERSHIP TIERS</h2>
          <div className="title-decorator" />
        </div>
        <div className="vip-tiers-grid">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`vip-tier-card ${tier.featured ? "featured" : ""}`}
              style={{ "--tier-color": tier.color } as React.CSSProperties}
            >
              {tier.featured && (
                <div className="tier-most-popular">Most Popular</div>
              )}
              <div className="tier-icon">{tier.icon}</div>
              <h3 className="tier-name">{tier.name}</h3>
              <p className="tier-spend">{tier.spend} annual spend</p>
              <ul className="tier-perks">
                {tier.perks.map((perk) => (
                  <li key={perk}>✦ {perk}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Sign Up */}
      <section className="vip-signup-section main-container">
        <div className="vip-signup-card glass-panel">
          {joined ? (
            <div className="signup-success slide-up">
              <Crown size={60} color="var(--color-gold)" />
              <h2>Welcome to the Royal Court!</h2>
              <p>
                You&apos;re now on the VIP waitlist. We&apos;ll send your welcome gift to{" "}
                <strong>{email}</strong> shortly.
              </p>
              <Link href="/shop" className="btn-gold">
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              <h2>JOIN THE COURT</h2>
              <div className="title-decorator" />
              <p className="signup-desc">
                Membership is free. Rewards start from your very first order.
              </p>
              <form className="signup-form" onSubmit={handleJoin}>
                <input
                  type="email"
                  placeholder="Enter your royal email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="signup-input"
                />
                <button type="submit" className="btn-gold signup-btn">
                  Join for Free
                </button>
              </form>
              <p className="signup-privacy">
                No spam, ever. Unsubscribe at any time.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
