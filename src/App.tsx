import { Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { MachineLine, TypewriterTicker } from './components/MotionText';
import { StudioExperience } from './three/StudioExperience';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('Starter (₹19,999 + ₹2,499/month)');
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgressRef.current = Math.min(1, Math.max(0, scrollTop / maxScroll));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="top" className="sky-atmosphere-bg relative min-h-screen text-white">
      {/* Global Cosmic Eclipse Blue Orbital Arc (cleanly framed, no top clipping) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[18vh] h-[82vw] w-[82vw] -translate-x-1/2 rounded-full border-[2.5px] border-[#1d4ed8]/80 shadow-[0_0_90px_rgba(29,78,216,0.5),inset_0_0_65px_rgba(99,102,241,0.28)] sm:top-[9vh] sm:h-[82vh] sm:w-[82vh]"
          style={{
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 85%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 85%)',
          }}
        />
      </div>

      {/* Global Architectural Hairline Border Grid */}
      <div className="sky-border-grid pointer-events-none fixed inset-0 z-0" />

      {/* Persistent Full-Viewport 3D Sky Tech Sculpture */}
      <Suspense fallback={null}>
        <StudioExperience scrollProgressRef={scrollProgressRef} />
      </Suspense>

      <Navbar isDarkSection={true} />

      {/* 01 / HERO SECTION — Balanced Swiss-Grid on Desktop + Dedicated 3D Window on Mobile */}
      <section className="relative z-20 flex min-h-screen flex-col justify-between px-4 pb-8 pt-20 sm:px-10 sm:pb-12 sm:pt-28 lg:justify-center">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 lg:flex-row lg:items-stretch lg:gap-10">
          {/* Left Column (2x2 compact grid below 3D window on mobile, left 23% on desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 flex flex-col justify-center border border-white/10 bg-[#02030c]/55 p-4 text-left backdrop-blur-md lg:order-1 lg:w-[23%] lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            <div className="grid grid-cols-2 gap-4 lg:flex lg:flex-col lg:gap-5">
              <div className="transition-transform duration-300 hover:translate-x-1.5">
                <span className="block font-syne text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-slate-400 sm:text-4xl lg:text-[2.85rem]">
                  <MachineLine text="FROM" showCursor={false} delayMs={0} />
                </span>
                <span className="mt-1 block font-serif-editorial text-xs italic tracking-wide text-slate-400 sm:text-sm">
                  01 — Strategy &amp; Discovery
                </span>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-1.5">
                <span className="block font-syne text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-slate-300 sm:text-4xl lg:text-[2.85rem]">
                  <MachineLine text="IDEAS" showCursor={false} delayMs={120} />
                </span>
                <span className="mt-1 block font-serif-editorial text-xs italic tracking-wide text-slate-400 sm:text-sm">
                  02 — 3D Design &amp; Experience
                </span>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-1.5">
                <span className="block font-syne text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.85rem]">
                  <MachineLine text="TO" showCursor={false} delayMs={240} />
                </span>
                <span className="mt-1 block font-serif-editorial text-xs italic tracking-wide text-slate-300 sm:text-sm">
                  03 — Websites, Apps &amp; AI
                </span>
              </div>

              <div className="transition-transform duration-300 hover:translate-x-1.5">
                <span className="block font-syne text-2xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-gradient-machine sm:text-4xl lg:text-[2.85rem]">
                  <MachineLine text="BUSINESS." showCursor={true} delayMs={360} />
                </span>
                <span className="mt-1 block font-serif-editorial text-xs italic tracking-wide text-[#93c5fd] sm:text-sm">
                  04 — Digital Growth Engine
                </span>
              </div>
            </div>
          </motion.div>

          {/* Mobile-only open 3D showcase spacer so users can see & tap the 3D sculpture clearly */}
          <div className="order-2 h-[220px] sm:h-[280px] lg:hidden" />

          {/* Right Column (top headline on mobile, right 23% on desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex flex-col justify-center border border-white/10 bg-[#02030c]/55 p-4 text-left backdrop-blur-md lg:order-2 lg:w-[23%] lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            <h1 className="flex flex-col gap-0.5 font-syne text-[2rem] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-gradient-machine sm:text-5xl lg:text-[3.3rem]">
              <span className="block transition-transform duration-300 hover:translate-x-1.5">
                <MachineLine text="LET'S" showCursor={false} delayMs={0} />
              </span>
              <span className="block transition-transform duration-300 hover:translate-x-1.5">
                <MachineLine text="BUILD" showCursor={false} delayMs={100} />
              </span>
              <span className="block transition-transform duration-300 hover:translate-x-1.5">
                <MachineLine text="YOUR" showCursor={false} delayMs={200} />
              </span>
              <span className="block transition-transform duration-300 hover:translate-x-1.5">
                <MachineLine text="DIGITAL" showCursor={false} delayMs={300} />
              </span>
              <span className="block transition-transform duration-300 hover:translate-x-1.5">
                <MachineLine text="FUTURE" showCursor={false} delayMs={400} />
              </span>
              <span className="block transition-transform duration-300 hover:translate-x-1.5">
                <MachineLine text="TOGETHER." showCursor={true} delayMs={500} />
              </span>
            </h1>

            <p className="mt-4 border-t border-white/15 pt-3 font-serif-editorial text-lg italic leading-snug tracking-wide text-slate-200">
              Websites, Apps &amp; Automation — All Under One Roof.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 02 / ABOUT US SECTION — Software, Website & Automation Team (1-Day Delivery) */}
      <section id="about" className="relative z-20 scroll-mt-16 px-4 pb-10 pt-10 sm:px-10 sm:pb-14 sm:pt-14">
        <div className="mx-auto max-w-[1360px]">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#2e3bff]" />
            <span className="font-syne text-xs font-bold uppercase tracking-[0.26em] text-[#93c5fd]">
              About Us
            </span>
          </motion.div>

          <h2 className="mt-4 flex max-w-4xl flex-wrap gap-x-3.5 gap-y-1 font-syne text-3xl font-bold uppercase leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            {['WE', 'BUILD', 'SOFTWARE,', 'WEBSITES', '&', 'AUTOMATION'].map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                initial={{ opacity: 0, x: -32, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
            {['DELIVERED', 'IN', '1', 'DAY'].map((word, i) => (
              <motion.span
                key={`hl-${word}-${i}`}
                initial={{ opacity: 0, x: -32, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.55, delay: (i + 6) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="text-gradient-machine inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h2>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            {/* Bottom-Left Editorial 1-Day Delivery Callout + Animated Typewriter Ticker */}
            <motion.div
              initial={{ opacity: 0, x: -48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="border-l-2 border-[#2e3bff] pl-4">
                <div className="font-syne text-3xl font-extrabold tracking-tight text-white">
                  24H
                </div>
                <div className="mt-0.5 font-serif-editorial text-lg italic tracking-wide text-slate-300">
                  Built today. Live tomorrow.
                </div>
              </div>
              <div className="mt-6">
                <TypewriterTicker
                  phrases={[
                    'Software built to last',
                    'Shipped in 24 hours',
                    'Automation without friction',
                    'One studio, every layer',
                  ]}
                  className="font-syne text-sm font-semibold uppercase tracking-[0.08em] text-white"
                />
              </div>
            </motion.div>

            {/* Bottom-Right Transparent Sharp Square About Us Card with Left-to-Right Scroll Entrance */}
            <motion.div
              initial={{ opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="rounded-none border border-white/20 bg-transparent p-6 backdrop-blur-[6px] sm:p-8">
                <p className="text-base font-medium leading-relaxed text-white drop-shadow-[0_2px_14px_rgba(2,3,12,0.98)] sm:text-lg">
                  We are a dedicated engineering team building{' '}
                  <span className="font-bold text-white">
                    custom software, high-converting websites, mobile apps, and smart business
                    automation
                  </span>
                  . From all-in-one tech services to lightning-fast{' '}
                  <span className="font-bold text-[#93c5fd]">1-day delivery</span> for starter
                  launches, we turn your ideas into working digital products without the wait.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    'SOFTWARE DEVELOPMENT',
                    'WEBSITES IN 1 DAY',
                    'MOBILE APPS',
                    'AI & N8N AUTOMATION',
                    'ALL TECH SERVICES',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-none border border-white/25 bg-[#02030c]/35 px-3.5 py-1.5 font-syne text-[11px] font-bold tracking-[0.1em] text-white drop-shadow-[0_1px_6px_rgba(2,3,12,0.95)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 03 / PLANS SECTION — All 3 Exact Pricing Packages */}
      <PricingSection onSelectPlan={setSelectedPlan} />

      {/* 04 / CONTACT & FOOTER — 3D Perimeter Wreath Framing CTA */}
      <ContactSection selectedPlan={selectedPlan} />
    </div>
  );
}
