"use client";

import React, { useEffect, useState } from "react";
import "./CursorTrail.css";

export default function CursorTrail() {
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Skip cursor trail on touch-only mobile/tablet devices to save battery & CPU
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      const newDot = { x: e.clientX, y: e.clientY, id: Date.now() + Math.random() };
      setTrail((prev) => [...prev, newDot].slice(-12));
    };

    window.addEventListener("mousemove", onMouseMove);

    const intervalId = window.setInterval(() => {
      setTrail((prev) => (prev.length > 0 ? prev.slice(1) : prev));
    }, 45);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.clearInterval(intervalId);
    };
  }, []);

  if (trail.length === 0) return null;

  return (
    <>
      {trail.map((dot, index) => (
        <div
          key={dot.id}
          className="custom-cursor-trail"
          style={{
            left: `${dot.x}px`,
            top: `${dot.y}px`,
            opacity: (index / 12) * 0.5,
            transform: `scale(${index / 12})`,
          }}
        />
      ))}
    </>
  );
}
