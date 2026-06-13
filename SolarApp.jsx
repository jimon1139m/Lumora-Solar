import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import Navbar from './src/components/Navbar.jsx';
import ScrollVideoHero from './src/components/ScrollVideoHero.jsx';
import StatsBar from './src/components/StatsBar.jsx';
import FeaturesSection from './src/components/FeaturesSection.jsx';
import ROICalculator from './src/components/ROICalculator.jsx';
import Testimonials from './src/components/Testimonials.jsx';
import ProcessSection from './src/components/ProcessSection.jsx';
import CTASection from './src/components/CTASection.jsx';
import Footer from './src/components/Footer.jsx';

export default function SolarApp() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
      wheelMultiplier: 0.8,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);

  return (
    <main className="min-h-screen" style={{ background: '#e8f0fe' }}>
      <Navbar />
      <ScrollVideoHero />
      <StatsBar />
      <FeaturesSection />
      <ROICalculator />
      <Testimonials />
      <ProcessSection />
      <CTASection />
      <Footer />
    </main>
  );
}
