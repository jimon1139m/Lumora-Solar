import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

export default function ROICalculator() {
  const [monthlyBill, setMonthlyBill] = useState(3000);
  const [roofArea, setRoofArea] = useState('200-400');
  const [systemType, setSystemType] = useState('Grid-Tied');

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const systemSize = roofArea === '<200' ? 3 : roofArea === '200-400' ? 5 : roofArea === '400-600' ? 8 : 10;
  const costMultiplier = systemType === 'Hybrid' ? 1.2 : systemType === 'Off-Grid' ? 1.4 : 1;
  const annualSavings = monthlyBill * 12 * 0.85;
  const systemCost = systemSize * 45000 * costMultiplier;
  const payback = systemCost / annualSavings;
  const co2Saved = systemSize * 1.2;
  const projection = Array.from({ length: 25 }, (_, i) => annualSavings * (i + 1) - systemCost);

  const fmt = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  const fmtN = (val) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 }).format(val);
  const sliderPct = ((monthlyBill - 500) / 9500) * 100;

  return (
    <section id="calculator" className="py-28 px-6" ref={ref} style={{ background: '#fff' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">

          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[55%]"
          >
            <span className="text-[10px] font-semibold tracking-[0.12em] uppercase block mb-3" style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}>Calculator</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12" style={{ color: '#1a2b4a' }}>See your savings</h2>

            <div className="flex flex-col gap-8">
              {/* Slider */}
              <div>
                <div className="flex justify-between items-end mb-3">
                  <label className="text-sm font-medium" style={{ color: '#1a2b4a' }}>Monthly Bill</label>
                  <span className="font-['JetBrains_Mono'] font-semibold text-lg" style={{ color: '#1a2b4a' }}>{fmt(monthlyBill)}</span>
                </div>
                <input
                  type="range" min="500" max="10000" step="500"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full h-[2px] rounded appearance-none outline-none cursor-pointer"
                  style={{ background: `linear-gradient(to right, #1a2b4a 0%, #1a2b4a ${sliderPct}%, #e2e8f0 ${sliderPct}%, #e2e8f0 100%)` }}
                />
                <style>{`
                  input[type='range']::-webkit-slider-thumb {
                    appearance: none; width: 14px; height: 14px;
                    background: #1a2b4a; border-radius: 50%; cursor: pointer;
                    border: 2px solid #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                  }
                  input[type='range']::-moz-range-thumb {
                    width: 14px; height: 14px;
                    background: #1a2b4a; border-radius: 50%; cursor: pointer;
                    border: 2px solid #fff;
                  }
                `}</style>
              </div>

              {/* Roof */}
              <div className="border-b pb-2" style={{ borderColor: '#e2e8f0' }}>
                <label className="text-xs block mb-1.5" style={{ color: '#6b7a8d' }}>Roof Area</label>
                <select value={roofArea} onChange={(e) => setRoofArea(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium outline-none appearance-none cursor-pointer"
                  style={{ color: '#1a2b4a' }}>
                  <option value="<200">&lt; 200 sq ft</option>
                  <option value="200-400">200–400 sq ft</option>
                  <option value="400-600">400–600 sq ft</option>
                  <option value="600+">600+ sq ft</option>
                </select>
              </div>

              {/* Type */}
              <div>
                <label className="text-xs block mb-3" style={{ color: '#6b7a8d' }}>System Type</label>
                <div className="flex gap-2">
                  {['Grid-Tied', 'Hybrid', 'Off-Grid'].map((type) => (
                    <button key={type} onClick={() => setSystemType(type)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
                        systemType === type
                          ? 'shadow-sm'
                          : 'hover:bg-slate-50'
                      }`}
                      style={systemType === type ? { background: '#1a2b4a', color: '#fff', borderColor: '#1a2b4a' } : { borderColor: '#cbd5e1', color: '#6b7a8d' }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="w-full lg:w-[45%] rounded-2xl border p-8 flex flex-col"
            style={{ background: '#f7f9fc', borderColor: '#e2e8f0' }}
          >
            <div className="flex flex-col gap-6 flex-1">
              <div>
                <span className="text-[9px] font-semibold tracking-[0.12em] uppercase block mb-1" style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}>System Size</span>
                <div className="font-['JetBrains_Mono'] font-semibold text-4xl" style={{ color: '#1a2b4a' }}>
                  <AnimatePresence mode="popLayout">
                    <motion.span key={systemSize} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
                      {systemSize}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-lg ml-1" style={{ color: '#6b7a8d' }}>kW</span>
                </div>
              </div>

              <div>
                <span className="text-[9px] font-semibold tracking-[0.12em] uppercase block mb-1" style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}>Annual Savings</span>
                <div className="font-['JetBrains_Mono'] font-semibold text-4xl" style={{ color: '#3D7A47' }}>₹{fmtN(annualSavings)}</div>
              </div>

              <div className="flex gap-8">
                <div>
                  <span className="text-[9px] font-semibold tracking-[0.12em] uppercase block mb-1" style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}>Payback</span>
                  <div className="font-['JetBrains_Mono'] font-semibold text-2xl" style={{ color: '#5BA4CF' }}>{fmtN(payback)} <span className="text-xs" style={{ color: '#6b7a8d' }}>yrs</span></div>
                </div>
                <div>
                  <span className="text-[9px] font-semibold tracking-[0.12em] uppercase block mb-1" style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}>CO₂ Saved</span>
                  <div className="font-['JetBrains_Mono'] font-semibold text-2xl" style={{ color: '#3D7A47' }}>{fmtN(co2Saved)} <span className="text-xs" style={{ color: '#6b7a8d' }}>t/yr</span></div>
                </div>
              </div>

              {/* Chart */}
              <div className="mt-2 pt-5 border-t" style={{ borderColor: '#e2e8f080' }}>
                <div className="flex justify-between items-end mb-3">
                  <span className="text-xs font-medium" style={{ color: '#1a2b4a' }}>25-Year Projection</span>
                  <span className="font-['JetBrains_Mono'] text-xs" style={{ color: '#3D7A47' }}>+{fmt(projection[24])}</span>
                </div>
                <div className="w-full h-20 flex items-end gap-[1px]">
                  {projection.map((val, idx) => {
                    const maxVal = Math.max(...projection, 1);
                    const heightPct = Math.abs(val / maxVal) * 100;
                    return (
                      <div key={idx} className="flex-1 group relative flex flex-col justify-end h-full">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={isInView ? { height: `${heightPct}%` } : { height: 0 }}
                          transition={{ duration: 0.4, delay: idx * 0.015 }}
                          className="w-full rounded-t-[1px]"
                          style={{ background: val >= 0 ? '#5BA4CF40' : '#5BA4CF15' }}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between text-[10px] mt-1.5" style={{ color: '#6b7a8d' }}>
                  <span>1</span><span>12</span><span>25</span>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 font-medium text-sm py-3 rounded-full transition-all hover:scale-[1.02] shadow-sm" style={{ background: '#1a2b4a', color: '#fff' }}>
              Get Custom Quote
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
