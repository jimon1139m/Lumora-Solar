import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    location: 'Mumbai',
    text: 'Our electricity bill dropped from ₹8,000/month to zero. Best investment we\'ve made.',
    savings: '₹96K/yr',
  },
  {
    name: 'Priya Patel',
    location: 'Ahmedabad',
    text: 'Seamless process from survey to installation. We\'re actually selling excess back to the grid.',
    savings: '₹72K/yr',
  },
  {
    name: 'Dr. Anand Kumar',
    location: 'Bengaluru',
    text: 'Payback under 2 years. Lumora handled all paperwork and approvals.',
    savings: '₹2.4L/yr',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-28 px-6" style={{ background: '#f7f9fc' }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-[10px] font-semibold tracking-[0.12em] uppercase block mb-3"
            style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight"
            style={{ color: '#1a2b4a' }}
          >
            What our customers say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="rounded-2xl border p-7 flex flex-col bg-white hover:shadow-md transition-all duration-300"
              style={{ borderColor: '#e2e8f0' }}
            >
              <p className="text-[14px] leading-relaxed flex-1 mb-6" style={{ color: '#3d5a80' }}>
                "{t.text}"
              </p>

              <div className="flex items-center justify-between pt-5 border-t" style={{ borderColor: '#f1f5f9' }}>
                <div>
                  <p className="text-sm font-medium" style={{ color: '#1a2b4a' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: '#6b7a8d' }}>{t.location}</p>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs font-semibold" style={{ color: '#3D7A47' }}>{t.savings}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
