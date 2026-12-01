import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import "./careers.css";

export const metadata: Metadata = {
  title: "Careers | CLEOPATRA",
  description: "Join the Cleopatra team — luxury Egyptian silver for Australia.",
};

export default function CareersPage() {
  return (
    <div className="careers-page main-container fade-in">
      <div className="careers-header">
        <img src="/deco-wings.png" alt="" className="careers-wings" />
        <h1>JOIN THE ROYAL COURT</h1>
        <div className="title-decorator" />
        <p>Help us bring the magic of ancient Egypt to Australia</p>
      </div>

      <div className="careers-content slide-up glass-panel">
        <span className="coming-soon-badge">Coming Soon</span>
        <h2>We&apos;re Growing</h2>
        <p>
          CLEOPATRA is an ambitious brand with a vision to become the leading
          luxury Egyptian silver brand in Australia. We look for passionate,
          creative people who believe in the power of great design.
        </p>
        <p>
          We don&apos;t have open positions listed yet — but we&apos;d love to hear from
          extraordinary people. Send your CV to{" "}
          <a href="mailto:cleopatra.silveraustralia@gmail.com">cleopatra.silveraustralia@gmail.com</a>.
        </p>
        <Link href="/contact" className="btn-gold" style={{ marginTop: "2rem", display: "inline-block" }}>
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
