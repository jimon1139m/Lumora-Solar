import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="py-32 px-6" ref={ref} style={{ background: '#e8f0fe' }}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-4"
          style={{ color: '#1a2b4a' }}
        >
          Start saving<br/>
          <span style={{ color: '#F5C842' }}>today</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-base mb-10 max-w-md mx-auto"
          style={{ color: '#6b7a8d' }}
        >
          Free custom quote in 60 seconds. No commitment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-3"
        >
          <button className="font-medium text-sm px-8 py-3 rounded-full transition-all hover:scale-105 shadow-md" style={{ background: '#1a2b4a', color: '#fff' }}>
            Get Free Quote
          </button>
          <button className="text-sm px-6 py-3 rounded-full border transition-colors hover:bg-white/50" style={{ borderColor: '#1a2b4a30', color: '#3d5a80' }}>
            1800-123-SOLAR
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex justify-center gap-6 text-xs"
          style={{ color: '#6b7a8d' }}
        >
          <span>BIS Certified</span>
          <span>·</span>
          <span>25-Year Warranty</span>
          <span>·</span>
          <span>10,000+ Installations</span>
        </motion.div>
      </div>
    </section>
  );
}
