'use client';

import { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

const stats: Stat[] = [
  { value: 500, suffix: '+', label: 'Santri Aktif', icon: '👨‍🎓' },
  { value: 15, suffix: '+', label: 'Tahun Berdiri', icon: '🏛️' },
  { value: 98, suffix: '%', label: 'Tingkat Kelulusan', icon: '🏆' },
  { value: 300, suffix: '+', label: 'Alumni Sukses', icon: '🌟' },
];

function useCountUp(target: number, duration = 1800, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, active]);
  return count;
}

function StatItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(stat.value, 1800, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.unobserve(el); } },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center p-6">
      <div className="text-4xl mb-2 animate-float">{stat.icon}</div>
      <div className="text-4xl md:text-5xl font-bold text-white mb-1">
        {count}{stat.suffix}
      </div>
      <div className="text-green-100 text-sm font-medium">{stat.label}</div>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="py-16 animated-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto divide-x divide-white/20">
          {stats.map((stat, i) => <StatItem key={i} stat={stat} />)}
        </div>
      </div>
    </section>
  );
}
