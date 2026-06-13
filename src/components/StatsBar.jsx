import React, { useRef, useEffect, useState } from 'react';

const CountUp = ({ end, suffix = '', prefix = '', duration = 2000 }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = null;
          const animate = (ts) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setValue(Math.floor(end * ease));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className="font-['JetBrains_Mono'] font-semibold tabular-nums">
      {prefix}{value.toLocaleString('en-IN')}{suffix}
    </span>
  );
};

const stats = [
  { prefix: '₹', value: 0, suffix: '', label: 'Electricity Bill' },
  { prefix: '', value: 25, suffix: ' Yrs', label: 'Warranty' },
  { prefix: '', value: 18, suffix: ' Mo', label: 'Payback' },
  { prefix: '', value: 40, suffix: '%', label: 'Tax Benefit' },
];

export default function StatsBar() {
  return (
    <section className="w-full border-y" style={{ background: '#fff', borderColor: '#e2e8f0' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x" style={{ divideColor: '#e2e8f0' }}>
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center justify-center py-10 px-4">
              <div className="text-2xl md:text-3xl mb-1.5" style={{ color: '#1a2b4a' }}>
                <CountUp end={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-[9px] font-semibold tracking-[0.12em] uppercase" style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
