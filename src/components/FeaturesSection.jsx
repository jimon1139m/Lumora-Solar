import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const tiers = [
  {
    name: 'Starter',
    capacity: '3–5 kW',
    price: '₹1,20,000',
    features: ['Grid-tied system', 'Net metering ready', '10-year warranty', 'Monitoring app'],
    cta: 'Get Quote',
  },
  {
    name: 'Power Home',
    capacity: '6–10 kW',
    price: '₹2,40,000',
    badge: 'Popular',
    features: ['Everything in Starter', 'Battery backup ready', '25-year warranty', 'Priority installation', 'Advanced monitoring'],
    cta: 'Get Quote',
    featured: true,
  },
  {
    name: 'Commercial',
    capacity: '15 kW+',
    price: 'Custom',
    features: ['Full commercial setup', 'Industrial inverters', 'Remote monitoring', 'Dedicated manager', 'Subsidy assistance'],
    cta: 'Contact Us',
  },
];

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="solutions" className="py-28 px-6" style={{ background: '#f7f9fc' }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[10px] font-semibold tracking-[0.12em] uppercase block mb-3"
            style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}
          >
            Solutions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight"
            style={{ color: '#1a2b4a' }}
          >
            Choose your system
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className={`relative rounded-2xl p-7 flex flex-col border transition-all duration-300 ${
                tier.featured
                  ? 'bg-white border-slate-200 shadow-lg shadow-slate-200/50 hover:shadow-xl'
                  : 'bg-white/50 border-slate-200/60 hover:bg-white hover:border-slate-200'
              }`}
            >
              {tier.badge && (
                <span className="absolute -top-2.5 right-6 text-[10px] font-medium tracking-wide uppercase px-3 py-0.5 rounded-full" style={{ background: '#F5C842', color: '#1a2b4a' }}>
                  {tier.badge}
                </span>
              )}

              <h3 className="font-semibold text-lg mb-0.5" style={{ color: '#1a2b4a' }}>{tier.name}</h3>
              <p className="text-xs mb-5" style={{ color: '#6b7a8d' }}>{tier.capacity}</p>

              <div className="mb-6">
                <span className="font-['JetBrains_Mono'] font-semibold text-2xl" style={{ color: '#1a2b4a' }}>{tier.price}</span>
              </div>

              <ul className="flex-1 flex flex-col gap-2.5 mb-6">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2.5 text-[13px]" style={{ color: '#3d5a80' }}>
                    <span className="w-1 h-1 rounded-full shrink-0" style={{ background: '#5BA4CF' }} />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-2.5 rounded-full text-[13px] font-medium transition-all ${
                tier.featured
                  ? 'hover:scale-[1.02] shadow-sm'
                  : 'border hover:bg-slate-50'
              }`}
              style={tier.featured ? { background: '#1a2b4a', color: '#fff' } : { borderColor: '#cbd5e1', color: '#3d5a80' }}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
