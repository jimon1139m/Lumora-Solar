import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
  TEXT OVERLAYS — each tied to a scroll progress range.
  The video starts assembled → scrolling down explodes the panel.
  Text phases match the layers as they separate.
*/
const PHASES = [
  {
    id: 'intro',
    startPct: 0,
    endPct: 0.10,
    title: 'Engineered',
    titleAccent: 'Layer by Layer.',
    subtitle: 'Scroll to explore what goes into a Lumora panel.',
    position: 'center',
  },
  {
    id: 'glass',
    startPct: 0.12,
    endPct: 0.30,
    label: '01',
    title: 'Tempered Glass',
    subtitle: 'Anti-reflective hydrophobic coating. High transmittance glass ensures maximum light absorption.',
    specs: [
      { name: 'Thickness', value: '3.2 mm' },
      { name: 'Impact Resistance', value: '25mm hail @ 80 km/h' },
    ],
    position: 'right',
  },
  {
    id: 'cells',
    startPct: 0.32,
    endPct: 0.52,
    label: '02',
    title: 'Mono PERC Cells',
    subtitle: 'High-density monocrystalline cells with Passivated Emitter and Rear Cell technology.',
    specs: [
      { name: 'Efficiency', value: '22.8%' },
      { name: 'Cell Layout', value: '144 Half-cut cells' },
    ],
    position: 'right',
  },
  {
    id: 'backsheet',
    startPct: 0.54,
    endPct: 0.72,
    label: '03',
    title: 'EVA Backsheet',
    subtitle: 'Ethylene-vinyl acetate encapsulation layer prevents moisture ingress and ensures UV stability.',
    specs: [
      { name: 'Lifespan', value: '25+ Years UV stable' },
      { name: 'Insulation', value: '1500V system rating' },
    ],
    position: 'right',
  },
  {
    id: 'frame',
    startPct: 0.74,
    endPct: 0.90,
    label: '04',
    title: 'Aluminum Frame',
    subtitle: 'Aircraft-grade anodized frame provides structural rigidity against heavy snow and wind loads.',
    specs: [
      { name: 'Material', value: '6063-T5 Anodized' },
      { name: 'Load Limit', value: '5400 Pa / 2400 Pa' },
    ],
    position: 'right',
  },
  {
    id: 'cta',
    startPct: 0.92,
    endPct: 1.0,
    title: 'Built to Last.',
    subtitle: 'Zero electricity bills. 25-year warranty. Made for India.',
    position: 'center',
    isCTA: true,
  },
];

export default function ScrollVideoHero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const overlayRefs = useRef({});
  const progressRef = useRef(null);
  const videoInitialized = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    let trigger;
    let targetTime = 0;
    let currentTime = 0;
    let lastTime = -1;
    let rafId;
    let firstFrame = true;

    const setup = () => {
      if (videoInitialized.current) return;
      videoInitialized.current = true;

      // Start at frame 0 (assembled state)
      video.currentTime = 0;

      // ── Create ScrollTrigger ──
      trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=600%',
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress; // 0 → 1

          if (video.duration) {
            targetTime = p * video.duration;
          }

          // Progress indicator
          if (progressRef.current) {
            progressRef.current.style.height = `${p * 100}%`;
          }
        },
      });

      // ── requestAnimationFrame render loop ──
      const updateFrame = () => {
        if (video.duration) {
          if (firstFrame) {
            currentTime = targetTime;
            firstFrame = false;
          } else {
            // LERP for smooth interpolation (60fps feel)
            currentTime += (targetTime - currentTime) * 0.1;
          }

          // Round to prevent infinite microscopic updates
          if (Math.abs(currentTime - targetTime) < 0.001) {
            currentTime = targetTime;
          }

          // Only proceed if time has changed to save CPU cycles
          if (Math.abs(currentTime - lastTime) > 0.0005) {
            // Only set currentTime if the video isn't currently decoding a seek, avoiding decoder choke
            if (!video.seeking) {
              video.currentTime = currentTime;
              lastTime = currentTime;
            }

            const currentProgress = currentTime / video.duration;

            // ── Text overlays ──
            PHASES.forEach((phase) => {
              const el = overlayRefs.current[phase.id];
              if (!el) return;

              let opacity = 0, y = 30, blur = 8;

              if (phase.id === 'intro') {
                if (currentProgress <= 0.06) {
                  opacity = 1; y = 0; blur = 0;
                } else if (currentProgress > 0.06 && currentProgress <= 0.10) {
                  const t = (currentProgress - 0.06) / (0.10 - 0.06);
                  opacity = 1 - t * t;
                  y = -20 * t * t;
                  blur = 8 * t * t;
                }
              } else if (phase.id === 'cta') {
                if (currentProgress >= 0.92) {
                  if (currentProgress < 0.96) {
                    const t = (currentProgress - 0.92) / (0.96 - 0.92);
                    opacity = t * (2 - t);
                    y = 30 * (1 - opacity);
                    blur = 8 * (1 - opacity);
                  } else {
                    opacity = 1; y = 0; blur = 0;
                  }
                }
              } else {
                const fadeIn = phase.startPct;
                const peakStart = phase.startPct + 0.04;
                const peakEnd = phase.endPct - 0.04;
                const fadeOut = phase.endPct;

                if (currentProgress >= fadeIn && currentProgress < peakStart) {
                  const t = (currentProgress - fadeIn) / (peakStart - fadeIn);
                  opacity = t * (2 - t);
                  y = 30 * (1 - opacity);
                  blur = 8 * (1 - opacity);
                } else if (currentProgress >= peakStart && currentProgress <= peakEnd) {
                  opacity = 1; y = 0; blur = 0;
                } else if (currentProgress > peakEnd && currentProgress <= fadeOut) {
                  const t = (currentProgress - peakEnd) / (fadeOut - peakEnd);
                  const e = t * t;
                  opacity = 1 - e;
                  y = -20 * e;
                  blur = 8 * e;
                }
              }

              el.style.opacity = opacity;
              el.style.transform = `translateY(${y}px)`;
              el.style.filter = blur > 0.1 ? `blur(${blur}px)` : 'none';
            });
          }
        }

        rafId = requestAnimationFrame(updateFrame);
      };

      rafId = requestAnimationFrame(updateFrame);
    };

    video.addEventListener('loadeddata', setup);
    if (video.readyState >= 2) setup();

    return () => {
      video.removeEventListener('loadeddata', setup);
      if (trigger) trigger.kill();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      id="technology"
      style={{ background: 'linear-gradient(180deg, #e8f0fe 0%, #d0e4f7 100%)' }}
    >
      {/* Video — full bleed */}
      <video
        ref={videoRef}
        src="/solar-explode.mp4"
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 1 }}
      />

      {/* Subtle top/bottom fade to blend with page */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#e8f0fe] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#e8f0fe] to-transparent" />
      </div>

      {/* Text overlays */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
        <div className="max-w-6xl mx-auto px-8 h-full relative">
          {PHASES.map((phase) => (
            <div
              key={phase.id}
              ref={(el) => (overlayRefs.current[phase.id] = el)}
              className={`absolute will-change-transform ${
                phase.position === 'center'
                  ? 'inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none'
                  : 'left-4 right-4 bottom-6 top-auto md:top-1/2 md:-translate-y-1/2 md:right-12 md:left-auto md:bottom-auto md:max-w-sm w-auto bg-white/75 backdrop-blur-xl border border-white/50 rounded-2xl p-6 md:p-7 shadow-2xl shadow-slate-900/5 text-left pointer-events-auto'
              }`}
              style={{ opacity: 0 }}
            >
              {phase.position === 'center' ? (
                <>
                  <h2
                    className="mb-3 font-bold leading-tight tracking-tight text-4xl md:text-6xl"
                    style={{ color: '#1a2b4a' }}
                  >
                    {phase.titleAccent ? (
                      <>
                        {phase.title}<br />
                        <span style={{ color: '#5BA4CF' }}>{phase.titleAccent}</span>
                      </>
                    ) : phase.title}
                  </h2>

                  <p
                    className="font-light leading-relaxed text-base md:text-lg max-w-xl mx-auto"
                    style={{ color: '#3d5a80' }}
                  >
                    {phase.subtitle}
                  </p>

                  {phase.isCTA && (
                    <div className="mt-8 pointer-events-auto flex items-center gap-3 justify-center">
                      <button
                        className="font-medium text-sm px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
                        style={{ background: '#1a2b4a', color: '#fff' }}
                      >
                        Get Free Quote
                      </button>
                      <button
                        className="font-medium text-sm px-6 py-3 rounded-full border transition-all duration-300 hover:bg-white/60"
                        style={{ borderColor: '#1a2b4a50', color: '#1a2b4a' }}
                      >
                        Learn More
                      </button>
                    </div>
                  )}

                  {phase.id === 'intro' && (
                    <div className="mt-10 flex flex-col items-center gap-2 opacity-40">
                      <span
                        className="text-[10px] font-medium tracking-[0.15em] uppercase"
                        style={{ color: '#1a2b4a' }}
                      >
                        Scroll to Explore
                      </span>
                      <div className="w-[1px] h-10" style={{ background: 'linear-gradient(to bottom, #1a2b4a60, transparent)' }} />
                    </div>
                  )}
                </>
              ) : (
                <>
                  {phase.label && (
                    <div className="flex items-center justify-between mb-4 border-b border-slate-200/40 pb-3">
                      <span
                        className="text-[10px] font-bold tracking-[0.15em] uppercase px-2 py-0.5 rounded bg-[#1a2b4a]/5"
                        style={{ color: '#1a2b4a', fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Layer {phase.label}
                      </span>
                      <span className="text-[10px] font-semibold" style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}>
                        0{phase.label} / 04
                      </span>
                    </div>
                  )}

                  <h2
                    className="mb-2 font-bold leading-tight tracking-tight text-xl md:text-2xl"
                    style={{ color: '#1a2b4a' }}
                  >
                    {phase.title}
                  </h2>

                  <p
                    className="font-light leading-relaxed text-[13px] md:text-sm"
                    style={{ color: '#3d5a80' }}
                  >
                    {phase.subtitle}
                  </p>

                  {phase.specs && (
                    <div className="mt-5 pt-4 border-t border-slate-200/40 grid grid-cols-2 gap-4">
                      {phase.specs.map((spec) => (
                        <div key={spec.name}>
                          <span
                            className="text-[10px] uppercase tracking-wider block"
                            style={{ color: '#6b7a8d', fontFamily: "'JetBrains Mono', monospace" }}
                          >
                            {spec.name}
                          </span>
                          <span className="text-xs font-semibold block mt-0.5" style={{ color: '#1a2b4a' }}>
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Minimal progress indicator */}
      <div
        className="fixed right-5 top-1/2 -translate-y-1/2 w-[2px] h-16 rounded-full overflow-hidden hidden lg:block"
        style={{ zIndex: 50, background: 'rgba(26,43,74,0.1)' }}
      >
        <div
          ref={progressRef}
          className="w-full rounded-full"
          style={{ height: '0%', background: '#1a2b4a' }}
        />
      </div>
    </section>
  );
}
