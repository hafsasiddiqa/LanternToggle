"use client";

import React, { useEffect, useState } from 'react';

interface Bubble {
  id: number;
  size: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
  opacity: number;
}

const FloatingBubbles: React.FC = () => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    // Create bubbles with random properties
    const newBubbles: Bubble[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      size: Math.floor(Math.random() * 20) + 5, // 5-24px
      left: Math.floor(Math.random() * 100), // 0-100% horizontal position
      top: Math.floor(Math.random() * 100), // 0-100% vertical position
      duration: Math.floor(Math.random() * 20) + 15, // 15-35s duration
      delay: Math.floor(Math.random() * 10) + 1, // 1-10s delay
      opacity: Math.random() * 0.4 + 0.1, // 0.1-0.5 opacity
    }));

    setBubbles(newBubbles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="absolute rounded-full bg-gradient-to-br from-accent-mint/20 to-accent-emerald/30 backdrop-blur-sm border border-white/10"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.left}%`,
            top: `${bubble.top}%`,
            opacity: bubble.opacity,
            animation: `float ${bubble.duration}s ease-in-out ${bubble.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingBubbles;