"use client";

import React, { useEffect, useState } from "react";
import "./CursorTrail.css";

export default function CursorTrail() {
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      const newDot = { x: e.clientX, y: e.clientY, id: Date.now() + Math.random() };
      setTrail((prev) => [...prev, newDot].slice(-12)); 
    };

    window.addEventListener("mousemove", onMouseMove);
    
    let lastTime = Date.now();
    const cleanTrail = () => {
      const now = Date.now();
      if (now - lastTime > 40) {
        setTrail((prev) => (prev.length > 0 ? prev.slice(1) : prev));
        lastTime = now;
      }
      animationFrameId = requestAnimationFrame(cleanTrail);
    };
    animationFrameId = requestAnimationFrame(cleanTrail);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (typeof window === "undefined") return null;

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
