import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Free Site Survey',
    desc: 'Our engineers assess your roof, shading, and electricity usage within 48 hours.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Custom Design',
    desc: 'AI-optimized panel layout tailored for maximum generation at your location.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Installation',
    desc: 'Certified technicians complete setup in 3–5 days with zero structural damage.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Power On',
    desc: 'Grid connection and net metering activated. Watch your meter run backwards.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
  },
];

export default function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-28 px-6" style={{ background: '#fff' }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[10px] font-semibold tracking-[0.12em] uppercase block mb-3"
            style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}
          >
            Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight"
            style={{ color: '#1a2b4a' }}
          >
            Four steps to freedom
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              className="relative flex flex-col p-6 group"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 right-0 w-full h-[1px] -z-0" style={{ left: '50%', background: '#e2e8f0' }} />
              )}

              <div className="w-11 h-11 rounded-full border flex items-center justify-center mb-5 transition-all duration-500 relative z-10 group-hover:border-[#5BA4CF] group-hover:text-[#5BA4CF]" style={{ borderColor: '#e2e8f0', color: '#6b7a8d', background: '#fff' }}>
                {step.icon}
              </div>

              <span className="text-[9px] font-semibold tracking-[0.15em] uppercase mb-2" style={{ color: '#F5C842', fontFamily: "'JetBrains Mono', monospace" }}>{step.num}</span>
              <h3 className="text-base font-medium mb-2" style={{ color: '#1a2b4a' }}>{step.title}</h3>
              <p className="text-[13px] leading-relaxed" style={{ color: '#6b7a8d' }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
