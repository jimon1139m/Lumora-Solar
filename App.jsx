import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useInView } from 'framer-motion';

const useCountUp = (endValue, duration, isInView) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      const easeOut = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      
      setCount(Math.floor(endValue * easeOut));
      
      if (percentage < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [endValue, duration, isInView]);

  return count;
};

// Stat component
const StatItem = ({ prefix, value, suffix, label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useCountUp(value, 2, isInView);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center py-8 px-4 flex-1 border-b md:border-b-0 md:border-r border-[#E8EDF3] last:border-0">
      <div className="font-['JetBrains_Mono'] font-bold text-4xl md:text-5xl text-[#1A2B4A] mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="font-['Inter'] font-medium text-sm text-[#6B7A8D] uppercase tracking-wider text-center">
        {label}
      </div>
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const [showDisassembled, setShowDisassembled] = useState(false);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero image transition on scroll
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      setShowDisassembled(latest > 0.3);
    });
  }, [scrollYProgress]);

  const navLinks = ["Solutions", "Why Solar", "ROI Calculator", "Contact"];

  return (
    <div className="min-h-screen bg-[#FFFFFF] font-['Inter'] text-[#1A2B4A] overflow-x-hidden selection:bg-[#5BA4CF] selection:text-white">
      {/* Import Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=JetBrains+Mono:wght@700&display=swap');
        body { margin: 0; background: #FFFFFF; }
      `}</style>

      {/* SECTION 1 - STICKY NAVBAR */}
      <motion.nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#FFFFFF] border-b border-[#E8EDF3]' : 'bg-[#FFFFFF]'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="5" fill="#F5C842" />
              <path d="M12 2V4M12 20V22M4 12H2M22 12H20M5.5 5.5L7 7M17 17L18.5 18.5M5.5 18.5L7 17M17 7L18.5 5.5" stroke="#F5C842" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className="font-bold text-xl tracking-tight text-[#1A2B4A]">LUMORA SOLAR</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <div 
                key={link}
                className="relative cursor-pointer py-2"
                onMouseEnter={() => setHoveredNav(link)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <span className="font-medium text-[15px] text-[#6B7A8D] transition-colors hover:text-[#5BA4CF]">
                  {link}
                </span>
                {hoveredNav === link && (
                  <motion.div
                    layoutId="navUnderline"
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#5BA4CF]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button className="hidden md:block bg-[#F5C842] text-[#1A2B4A] font-bold text-sm px-6 py-2.5 rounded-full hover:bg-[#eab308] transition-colors shadow-sm">
              Get Free Quote
            </button>
            
            {/* Hamburger */}
            <button 
              className="md:hidden p-2 text-[#1A2B4A]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-[#FFFFFF] border-b border-[#E8EDF3]"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <span key={link} className="font-medium text-[#6B7A8D] py-2 border-b border-[#E8EDF3] last:border-0 hover:text-[#5BA4CF] transition-colors cursor-pointer">
                    {link}
                  </span>
                ))}
                <button className="bg-[#F5C842] text-[#1A2B4A] font-bold py-3 rounded-full mt-2 w-full transition-colors hover:bg-[#eab308]">
                  Get Free Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* SECTION 2 - HERO */}
      <section ref={heroRef} className="relative w-full min-h-[100vh] pt-20 bg-[#FFFFFF] flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-8 pt-10 pb-20">
          
          {/* Left Text Stack */}
          <div className="w-full lg:w-1/2 flex flex-col items-start gap-6 z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex items-center border border-[#5BA4CF] text-[#5BA4CF] px-4 py-1.5 rounded-full font-semibold text-[13px] tracking-wide"
            >
              Next Generation Solar
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl md:text-[72px] font-black text-[#1A2B4A] leading-[1.05] tracking-tight"
            >
              Power Your Home.<br />Protect Your Planet.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-lg md:text-[20px] text-[#6B7A8D] font-normal max-w-lg leading-relaxed"
            >
              Premium monocrystalline solar panels engineered for Indian climate. Zero electricity bills. 25-year warranty.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-4 mt-2 w-full sm:w-auto"
            >
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-[#F5C842] text-[#1A2B4A] font-bold text-[18px] px-8 py-4 rounded-full shadow-lg shadow-[#F5C842]/20 transition-shadow hover:shadow-[#F5C842]/40"
              >
                Calculate My Savings
              </motion.button>
              
              <motion.button 
                whileHover={{ backgroundColor: "rgba(26, 43, 74, 0.05)" }}
                className="w-full sm:w-auto border border-[#1A2B4A] text-[#1A2B4A] font-semibold text-[16px] px-8 py-4 rounded-full transition-colors"
              >
                View Solutions &rarr;
              </motion.button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-4 text-[#6B7A8D] font-medium text-[13px]"
            >
              <span className="flex items-center gap-2">🏆 10,000+ Installations</span>
              <span className="flex items-center gap-2">⚡ 25yr Warranty</span>
              <span className="flex items-center gap-2">🌿 BIS Certified</span>
            </motion.div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 relative min-h-[400px] md:min-h-[600px] flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-full max-w-lg aspect-square"
              style={{ filter: 'drop-shadow(0 0 40px rgba(91,164,207,0.25))' }}
            >
              <AnimatePresence>
                {!showDisassembled ? (
                  <motion.img 
                    key="assembled"
                    src="/assemble_solar.png"
                    alt="Assembled Solar Panel"
                    className="absolute inset-0 w-full h-full object-contain"
                    initial={{ opacity: 0, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, filter: 'blur(10px)' }}
                    transition={{ duration: 0.5 }}
                  />
                ) : (
                  <motion.img 
                    key="disassembled"
                    src="/disassemble_solar.png"
                    alt="Disassembled Solar Panel Details"
                    className="absolute inset-0 w-full h-full object-contain"
                    initial={{ opacity: 0, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, filter: 'blur(10px)' }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </AnimatePresence>

              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -bottom-4 -right-4 md:bottom-10 md:-right-8 bg-[#FFFFFF] p-4 rounded-xl shadow-xl border border-[#E8EDF3] flex items-center gap-3 z-20"
              >
                <div className="w-3 h-3 rounded-full bg-[#3D7A47] animate-pulse" />
                <div className="flex flex-col">
                  <span className="font-bold text-[#1A2B4A] text-lg leading-tight">22%</span>
                  <span className="text-[#6B7A8D] text-xs font-medium uppercase tracking-wide">Efficiency Rating</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - WHY SOLAR STATS BAR */}
      <section className="w-full bg-[#F7F9FC] border-t-[3px] border-t-[#5BA4CF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-stretch w-full py-2">
            <StatItem prefix="₹" value={0} suffix="" label="Electricity Bill" />
            <StatItem prefix="" value={25} suffix=" Years" label="Performance Warranty" />
            <StatItem prefix="" value={18} suffix=" Months" label="Average Payback Period" />
            <StatItem prefix="" value={40} suffix="%" label="Tax Benefit Available" />
          </div>
        </div>
      </section>

      {/* PART 1 COMPLETE */}
    </div>
  );
}
