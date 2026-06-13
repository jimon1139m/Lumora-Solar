import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Part2() {
  const [monthlyBill, setMonthlyBill] = useState(3000);
  const [roofArea, setRoofArea] = useState('200-400');
  const [stateName, setStateName] = useState('Maharashtra');
  const [systemType, setSystemType] = useState('Grid-Tied');

  // Calculator Logic
  const systemSize = roofArea === '<200' ? 3 : roofArea === '200-400' ? 5 : roofArea === '400-600' ? 8 : 10;
  const annualSavings = monthlyBill * 12 * 0.85;
  const systemCost = systemSize * 45000;
  const payback = systemCost / annualSavings;
  const co2Saved = systemSize * 1.2;
  const projection = Array.from({length: 25}, (_, i) => annualSavings * (i + 1) - systemCost);

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  const formatNumber = (val) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 }).format(val);

  // Framer motion variants for stagger
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const AnimatedNumber = ({ value, prefix = "", suffix = "", className }) => (
    <div className={`font-['JetBrains_Mono'] font-bold text-[48px] ${className} flex items-center`}>
      {prefix}
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3, type: "spring", stiffness: 200, damping: 20 }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
      {suffix}
    </div>
  );

  return (
    <div className="w-full font-['Inter'] text-[#1A2B4A] selection:bg-[#5BA4CF] selection:text-white">
      <style>{`
        input[type='range']::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: #F5C842;
          border-radius: 50%;
          cursor: pointer;
          border: 3px solid #FFFFFF;
          box-shadow: 0 4px 12px rgba(26,43,74,0.15);
        }
        input[type='range']::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: #F5C842;
          border-radius: 50%;
          cursor: pointer;
          border: 3px solid #FFFFFF;
          box-shadow: 0 4px 12px rgba(26,43,74,0.15);
        }
      `}</style>

      {/* SECTION 4 - SERVICES / PRODUCT TIERS */}
      <section className="py-24 bg-[#FFFFFF] px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          
          {/* Section Header */}
          <div className="text-center mb-16 max-w-2xl">
            <span className="block text-[#5BA4CF] font-bold text-[12px] uppercase tracking-[0.15em] mb-3">
              OUR SOLUTIONS
            </span>
            <h2 className="text-[#1A2B4A] font-extrabold text-[40px] md:text-[52px] leading-[1.1] mb-6">
              Choose Your Solar System
            </h2>
            <p className="text-[#6B7A8D] text-[18px] font-normal">
              Every system is custom-designed for your roof, consumption, and budget.
            </p>
          </div>

          {/* Product Cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Card 1: Starter */}
            <motion.div variants={cardVariants} className="bg-[#FFFFFF] rounded-[16px] border border-[#E8EDF3] p-8 flex flex-col shadow-[0_4px_24px_rgba(26,43,74,0.08)]">
              <h3 className="text-[#1A2B4A] font-bold text-[24px] mb-2">Starter Home</h3>
              <p className="text-[#6B7A8D] font-medium text-[16px] mb-6">3–5 kW capacity</p>
              <div className="mb-8">
                <span className="text-[#6B7A8D] text-[14px]">From </span>
                <span className="text-[#1A2B4A] font-['JetBrains_Mono'] font-bold text-[28px]">₹1,20,000</span>
              </div>
              <ul className="flex-1 flex flex-col gap-4 mb-8">
                {["Grid-tied system", "Net metering ready", "10-year panel warranty", "Basic monitoring app"].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#5BA4CF] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#6B7A8D] text-[15px]">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full border-2 border-[#5BA4CF] text-[#5BA4CF] font-bold text-[16px] transition-colors hover:bg-[#5BA4CF] hover:text-[#FFFFFF]">
                Get Quote
              </button>
            </motion.div>

            {/* Card 2: Power Home (Featured) */}
            <motion.div variants={cardVariants} className="bg-[#1A2B4A] rounded-[16px] border border-[#1A2B4A] p-8 flex flex-col shadow-[0_12px_40px_rgba(26,43,74,0.2)] relative transform md:-translate-y-4">
              <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-3">
                <span className="bg-[#F5C842] text-[#1A2B4A] font-bold text-[12px] uppercase tracking-wide py-1 px-4 rounded-full shadow-md">
                  Most Popular
                </span>
              </div>
              <h3 className="text-[#FFFFFF] font-bold text-[24px] mb-2">Power Home</h3>
              <p className="text-[#5BA4CF] font-medium text-[16px] mb-6">6–10 kW capacity</p>
              <div className="mb-8">
                <span className="text-[#6B7A8D] text-[14px]">From </span>
                <span className="text-[#FFFFFF] font-['JetBrains_Mono'] font-bold text-[28px]">₹2,40,000</span>
              </div>
              <ul className="flex-1 flex flex-col gap-4 mb-8">
                {["Everything in Starter", "Battery backup ready", "25-year panel warranty", "Priority installation", "Advanced monitoring dashboard"].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#5BA4CF] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#F7F9FC] text-[15px]">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full bg-[#F5C842] text-[#1A2B4A] font-bold text-[16px] transition-colors hover:bg-[#eab308] shadow-lg shadow-[#F5C842]/20">
                Get Quote
              </button>
            </motion.div>

            {/* Card 3: Commercial Pro */}
            <motion.div variants={cardVariants} className="bg-[#FFFFFF] rounded-[16px] border border-[#E8EDF3] p-8 flex flex-col shadow-[0_4px_24px_rgba(26,43,74,0.08)]">
              <h3 className="text-[#1A2B4A] font-bold text-[24px] mb-2">Commercial Pro</h3>
              <p className="text-[#6B7A8D] font-medium text-[16px] mb-6">15 kW+ capacity</p>
              <div className="mb-8">
                <span className="text-[#1A2B4A] font-['JetBrains_Mono'] font-bold text-[28px]">Custom Pricing</span>
              </div>
              <ul className="flex-1 flex flex-col gap-4 mb-8">
                {["Full commercial setup", "Industrial inverters", "Remote monitoring + alerts", "Dedicated account manager", "Subsidy assistance"].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#5BA4CF] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#6B7A8D] text-[15px]">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full border-2 border-[#3D7A47] text-[#3D7A47] font-bold text-[16px] transition-colors hover:bg-[#3D7A47] hover:text-[#FFFFFF]">
                Talk to Expert
              </button>
            </motion.div>
          </motion.div>

          {/* Trusted Brands Bar */}
          <div className="w-full mt-24 flex flex-col items-center">
            <span className="text-[#6B7A8D] font-medium text-[13px] mb-6 uppercase tracking-wider">Trusted Brands We Install</span>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {["TATA Power", "Waaree", "Luminous", "Havells"].map((brand) => (
                <div key={brand} className="h-12 w-32 bg-[#F7F9FC] border border-[#E8EDF3] rounded flex items-center justify-center text-[#6B7A8D] font-medium text-sm">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - ROI CALCULATOR */}
      <section className="py-24 bg-[#F7F9FC] px-6 border-t border-[#E8EDF3]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left - Inputs (60%) */}
          <div className="w-full lg:w-[55%] flex flex-col justify-center">
            {/* Header left-aligned */}
            <div className="mb-12">
              <span className="block text-[#5BA4CF] font-bold text-[12px] uppercase tracking-[0.15em] mb-3">
                ROI CALCULATOR
              </span>
              <h2 className="text-[#1A2B4A] font-extrabold text-[40px] md:text-[48px] leading-[1.1] mb-4">
                See Your Savings<br/>Before You Buy
              </h2>
              <p className="text-[#6B7A8D] text-[18px] font-normal">
                Real numbers. No guesswork.
              </p>
            </div>

            <div className="flex flex-col gap-10">
              {/* Input 1: Slider */}
              <div>
                <div className="flex justify-between items-end mb-4">
                  <label className="text-[#1A2B4A] font-semibold text-[16px]">Monthly Electricity Bill</label>
                  <span className="text-[#1A2B4A] font-['JetBrains_Mono'] font-bold text-[24px]">
                    {formatCurrency(monthlyBill)}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="10000" 
                  step="500"
                  value={monthlyBill} 
                  onChange={e => setMonthlyBill(Number(e.target.value))}
                  className="w-full h-2 bg-[#6B7A8D] rounded-lg appearance-none outline-none"
                  style={{
                    background: `linear-gradient(to right, #5BA4CF 0%, #5BA4CF ${(monthlyBill-500)/(10000-500)*100}%, #6B7A8D ${(monthlyBill-500)/(10000-500)*100}%, #6B7A8D 100%)`
                  }}
                />
              </div>

              {/* Input 2: Roof Area */}
              <div className="border-b border-[#1A2B4A] pb-2">
                <label className="text-[#6B7A8D] font-medium text-[14px] block mb-2">Roof Area Available</label>
                <select 
                  value={roofArea}
                  onChange={e => setRoofArea(e.target.value)}
                  className="w-full bg-transparent text-[#1A2B4A] font-semibold text-[18px] outline-none appearance-none cursor-pointer"
                >
                  <option value="<200">&lt; 200 sq ft</option>
                  <option value="200-400">200–400 sq ft</option>
                  <option value="400-600">400–600 sq ft</option>
                  <option value="600+">600+ sq ft</option>
                </select>
              </div>

              {/* Input 3: State */}
              <div className="border-b border-[#1A2B4A] pb-2">
                <label className="text-[#6B7A8D] font-medium text-[14px] block mb-2">State</label>
                <select 
                  value={stateName}
                  onChange={e => setStateName(e.target.value)}
                  className="w-full bg-transparent text-[#1A2B4A] font-semibold text-[18px] outline-none appearance-none cursor-pointer"
                >
                  {["Maharashtra", "Gujarat", "Karnataka", "Tamil Nadu", "Delhi", "Rajasthan", "Uttar Pradesh", "Haryana", "Telangana", "Kerala"].map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              {/* Input 4: System Type */}
              <div>
                <label className="text-[#6B7A8D] font-medium text-[14px] block mb-4">System Type</label>
                <div className="flex flex-wrap gap-4">
                  {["Grid-Tied", "Hybrid", "Off-Grid"].map(type => (
                    <button
                      key={type}
                      onClick={() => setSystemType(type)}
                      className={`px-6 py-2.5 rounded-full font-semibold text-[14px] transition-all border ${systemType === type ? 'bg-[#1A2B4A] text-[#FFFFFF] border-[#1A2B4A]' : 'bg-transparent text-[#6B7A8D] border-[#6B7A8D] hover:border-[#1A2B4A] hover:text-[#1A2B4A]'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Results (45%) */}
          <div className="w-full lg:w-[45%] bg-[#FFFFFF] rounded-[24px] p-8 md:p-10 shadow-[0_8px_32px_rgba(26,43,74,0.06)] border border-[#E8EDF3] flex flex-col h-full">
            
            <div className="flex flex-col gap-8 flex-1">
              <div>
                <span className="text-[#6B7A8D] font-medium text-[14px] uppercase tracking-wide block mb-1">Recommended System Size</span>
                <AnimatedNumber value={systemSize} suffix=" kW" className="text-[#1A2B4A]" />
              </div>

              <div>
                <span className="text-[#6B7A8D] font-medium text-[14px] uppercase tracking-wide block mb-1">Annual Savings</span>
                <AnimatedNumber value={formatNumber(annualSavings)} prefix="₹" className="text-[#F5C842]" />
              </div>

              <div className="flex flex-col sm:flex-row gap-8">
                <div className="flex-1">
                  <span className="text-[#6B7A8D] font-medium text-[14px] uppercase tracking-wide block mb-1">Payback Period</span>
                  <AnimatedNumber value={formatNumber(payback)} suffix=" Years" className="text-[#3D7A47] !text-[32px]" />
                </div>
                <div className="flex-1">
                  <span className="text-[#6B7A8D] font-medium text-[14px] uppercase tracking-wide block mb-1">CO₂ Saved Annually</span>
                  <AnimatedNumber value={formatNumber(co2Saved)} suffix=" Tonnes" className="text-[#5BA4CF] !text-[32px]" />
                </div>
              </div>

              {/* 25-Year Projection Bar Visualization */}
              <div className="mt-4 pt-8 border-t border-[#E8EDF3]">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-[#1A2B4A] font-bold text-[16px]">25-Year Projection</span>
                  <span className="text-[#3D7A47] font-['JetBrains_Mono'] font-bold text-[18px]">
                    +{formatCurrency(projection[24])}
                  </span>
                </div>
                
                {/* SVG Bar Chart */}
                <div className="w-full h-32 relative flex items-end justify-between gap-1 mt-2">
                  {projection.map((val, idx) => {
                    // Max value for scaling
                    const maxVal = Math.max(...projection, 0);
                    const minVal = Math.min(...projection, 0);
                    const range = maxVal - minVal || 1;
                    
                    // Height percentage (if negative, it drops below a baseline)
                    // For solar, typically year 1 is negative (cost), then it goes up.
                    const isPositive = val >= 0;
                    const heightPct = Math.abs(val / maxVal) * 100;
                    
                    return (
                      <div key={idx} className="relative flex-1 group flex flex-col justify-end h-full">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPct}%` }}
                          transition={{ duration: 0.5, type: "spring", stiffness: 100, damping: 20 }}
                          className={`w-full rounded-t-sm ${isPositive ? 'bg-[#5BA4CF]' : 'bg-[#E8EDF3]'}`}
                        />
                        {/* Tooltip */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#1A2B4A] text-white text-[11px] font-['JetBrains_Mono'] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap pointer-events-none">
                          Year {idx + 1}: {formatCurrency(val)}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between text-[#6B7A8D] text-[12px] font-medium mt-2">
                  <span>Year 1</span>
                  <span>Year 12</span>
                  <span>Year 25</span>
                </div>
              </div>
            </div>

            <button className="w-full mt-10 bg-[#F5C842] text-[#1A2B4A] font-bold text-[18px] py-4 rounded-full transition-all hover:bg-[#eab308] hover:scale-[1.02] shadow-lg shadow-[#F5C842]/20">
              Get My Custom Quote &rarr;
            </button>
          </div>
          
        </div>
      </section>

      {/* PART 2 COMPLETE */}
    </div>
  );
}
