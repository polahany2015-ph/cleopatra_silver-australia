"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import "./AnnouncementBar.css";

const MESSAGES = [
  "✦ Free Insured Shipping Across Australia ✦",
  "✦ Guaranteed Authentic 925 Sterling Silver ✦",
  "✦ Mother's Day Sale — Order by May 4 with Express ✦",
  "✦ Certificate of Authenticity with Every Order ✦",
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % MESSAGES.length);
        setAnimating(false);
      }, 500); // fade out duration
    }, 4000); // 4 seconds per message
    return () => clearInterval(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="announcement-bar">
      <div className={`announcement-text ${animating ? "fade-out" : "fade-in"}`}>
        {MESSAGES[index]}
      </div>
      <button className="announcement-close" onClick={() => setVisible(false)}>
        <X size={16} />
      </button>
    </div>
  );
}
