"use client"

import { motion } from "motion/react"
import { Check } from "lucide-react"
import React from "react"

const TIERS = [
  {
    name: "Silver",
    image: "/assets/alexandria_1.jpg",
    price: "$0 – $199",
    description: "annual spend",
    perks: ["Early Access to New Arrivals", "Birthday Bonus"],
    color: "#C0C0C0",
    buttonText: "Join Silver",
  },
  {
    name: "Gold",
    image: "/assets/alexandria_3.jpg",
    price: "$200 – $499",
    description: "annual spend",
    perks: [
      "All Silver Benefits",
      "10% Loyalty Discount",
      "Free Engraving on Orders",
    ],
    color: "#D4AF37",
    buttonText: "Join Gold",
    featured: true,
  },
  {
    name: "Pharaoh",
    image: "/assets/alexandria_4.jpg",
    price: "$500+",
    description: "annual spend",
    perks: [
      "All Gold Benefits",
      "Personal Stylist Consultation",
      "20% Loyalty Discount",
      "Exclusive Limited Drops",
    ],
    color: "#E8C84A",
    buttonText: "Join Pharaoh",
  },
];

export default function PricingPage() {
  return (
    <section className="relative flex flex-col items-center py-12 z-10 w-full">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: "var(--font-cinzel), serif" }}>
          MEMBERSHIP TIERS
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6 mb-4 opacity-70"></div>
        <p className="mt-4 text-lg text-neutral-400 max-w-xl mx-auto">
          Join the Royal Court. Discover a world of unparalleled luxury and unlock exclusive rewards reserved only for our finest members.
        </p>
      </div>

      <div className="flex w-full flex-col items-center justify-center gap-6 max-w-5xl mx-auto px-4 md:px-0">
        {TIERS.map((tier, index) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.15 }}
            className={`relative flex w-full flex-col md:flex-row items-center justify-between rounded-2xl border px-8 py-8 md:py-6 shadow-xl transition-all duration-500 hover:scale-[1.02] bg-[#050A19]/60 backdrop-blur-md overflow-hidden ${
              tier.featured ? "border-[#D4AF37]/50 shadow-[0_0_30px_rgba(212,175,55,0.15)]" : "border-white/10"
            }`}
          >
            {/* Background elegant glow for featured */}
            {tier.featured && (
              <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
            )}

            {/* Image */}
            <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-10 z-10 relative">
              <div className="absolute inset-0 rounded-full blur-md opacity-50" style={{ backgroundColor: tier.color }}></div>
              <img 
                src={tier.image} 
                alt={`${tier.name} Tier`} 
                className="relative w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-[3px] shadow-2xl transition-transform duration-700 hover:scale-110 hover:rotate-2"
                style={{ borderColor: tier.color }}
              />
            </div>

            {/* Info */}
            <div className="flex flex-col text-center md:text-left mb-8 md:mb-0 md:mr-auto z-10 w-full md:w-1/4">
              {tier.featured && (
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold mb-3 inline-block px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 w-max mx-auto md:mx-0 shadow-sm" style={{ color: tier.color }}>
                  Most Popular
                </div>
              )}
              <h3 className="text-3xl md:text-4xl font-bold mb-2 tracking-widest" style={{ color: tier.color, fontFamily: "var(--font-cinzel), serif" }}>
                {tier.name}
              </h3>
              <div className="text-2xl font-extrabold text-white tracking-wide">
                {tier.price}
              </div>
              <div className="text-neutral-400 text-[11px] uppercase tracking-[0.15em] mt-1.5 font-medium">
                {tier.description}
              </div>
            </div>

            {/* Perks */}
            <div className="flex-shrink-0 mb-8 md:mb-0 md:mx-6 z-10 w-full md:w-auto flex justify-center md:justify-start">
              <ul className="text-neutral-200 space-y-3.5 text-sm max-w-xs w-full">
                {tier.perks.map((perk, i) => (
                  <li key={i} className="flex items-start justify-start text-left group">
                    <div className="mt-0.5 p-1 rounded-full mr-3 bg-white/5 group-hover:bg-white/10 transition-colors">
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: tier.color }} strokeWidth={3} />
                    </div>
                    <span className="leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity font-medium">{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Button */}
            <div className="flex-shrink-0 z-10 w-full md:w-52 md:ml-4">
              <button 
                className="w-full rounded-xl px-6 py-4 font-bold uppercase tracking-widest text-[13px] transition-all duration-300 hover:opacity-90 shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-lg transform hover:-translate-y-0.5"
                style={{ 
                  backgroundColor: tier.featured ? tier.color : "white", 
                  color: tier.featured ? "#000" : "#111",
                }}
              >
                {tier.buttonText}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
