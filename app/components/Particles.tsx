'use client';

import { useEffect, useRef } from 'react';

export default function Particles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles: HTMLDivElement[] = [];

    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      const size = Math.random() * 8 + 4;
      p.className = 'particle';
      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        bottom: -20px;
        background: rgba(255,255,255,${Math.random() * 0.3 + 0.1});
        animation-duration: ${Math.random() * 10 + 8}s;
        animation-delay: ${Math.random() * 8}s;
      `;
      container.appendChild(p);
      particles.push(p);
    }

    return () => { particles.forEach(p => p.remove()); };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none" />;
}
