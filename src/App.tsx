import { Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { TypewriterTicker } from './components/MotionText';
import { StudioExperience } from './three/StudioExperience';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('Starter (₹19,999 + ₹2,499/month)');
  const [cursor, setCursor] = useState({ x: -500, y: -500 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgressRef.current = Math.min(1, Math.max(0, scrollTop / maxScroll));
    };

    const handleMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div id="top" className="sky-atmosphere-bg relative min-h-screen overflow-x-hidden text-white">
      {/* Crisp Diagonal 45° Accent Lines + Dot-Matrix Clusters (matching the Liquid Effect reference) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Top-Right & Bottom-Left Dot-Matrix Clusters */}
        <div
          className="dot-matrix-pattern absolute right-[4%] top-[14%] h-56 w-56 opacity-75 sm:h-72 sm:w-72"
          style={{
            maskImage: 'radial-gradient(circle at center, black 35%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 78%)',
          }}
        />
        <div
          className="dot-matrix-pattern absolute bottom-[8%] left-[3%] h-52 w-52 opacity-70 sm:h-64 sm:w-64"
          style={{
            maskImage: 'radial-gradient(circle at center, black 35%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 78%)',
          }}
        />

        {/* Diagonal 45° Crisp Strokes */}
        <span className="absolute left-[-4%] top-[22%] h-px w-64 -rotate-45 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        <span className="absolute right-[18%] top-[14%] h-px w-56 -rotate-45 bg-gradient-to-r from-transparent via-[#7dd3fc]/40 to-transparent" />
        <span className="absolute bottom-[24%] right-[28%] h-px w-72 -rotate-45 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <span className="absolute bottom-[12%] left-[12%] h-px w-48 -rotate-45 bg-gradient-to-r from-transparent via-[#818cf8]/35 to-transparent" />
      </div>

      {/* Interactive Cursor Warm Copper-Gold Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${cursor.x}px ${cursor.y}px, rgba(245, 158, 11, 0.16), rgba(194, 65, 12, 0.08) 40%, transparent 72%)`,
        }}
      />

      {/* Global Architectural Hairline Border Grid */}
      <div className="sky-border-grid pointer-events-none fixed inset-0 z-0" />

      {/* Persistent Full-Viewport 3D Sky Tech Sculpture */}
      <Suspense fallback={null}>
        <StudioExperience scrollProgressRef={scrollProgressRef} />
      </Suspense>

      <Navbar isDarkSection={true} />

      {/* 01 / HERO SECTION — Cinematic Full-Screen 3D + Mixed-Type Editorial Centerpiece + Interactive Bottom Dock */}
      <section className="relative z-20 flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-7 pt-20 sm:px-10 sm:pt-24">
        {/* Subtle Giant Ghost Watermark behind the 3D Sculpture */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none text-center font-syne text-[16vw] font-extrabold uppercase leading-none tracking-[-0.05em] text-white/[0.025]">
          HENCEBUILT
        </div>

        {/* Centered Editorial Block */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-start pt-4 text-center lg:justify-center lg:pt-0">
          <div className="max-w-3xl">
            {/* Consistent Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center justify-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[#ea580c]" />
              <span className="font-syne text-xs font-bold uppercase tracking-[0.26em] text-[#fde6c4]">
                From Ideas To Business
              </span>
              <span className="h-[2px] w-8 bg-[#ea580c]" />
            </motion.div>

            {/* Consistent Uppercase Syne Headline */}
            <h1 className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 font-syne text-3xl font-bold uppercase leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.75rem]">
              {['YOUR', 'CONTENT', 'DESERVES', 'A'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
              {['HOME', 'OF', 'ITS', 'OWN'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: (i + 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient-machine inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-4 max-w-xl font-serif-editorial text-base italic tracking-wide text-slate-300 sm:text-lg"
            >
              Websites, Apps &amp; Automation — All Under One Roof.
            </motion.p>

            {/* Desktop Action Dock (hidden on mobile so button sits below the 3D animation) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-7 hidden flex-wrap items-center justify-center gap-3 lg:flex"
            >
              <a
                href="#pricing"
                className="bg-white px-5 py-2.5 font-syne text-[11px] font-bold uppercase tracking-[0.14em] text-[#140b08] transition hover:bg-[#ea580c] hover:text-white"
              >
                Explore Plans →
              </a>
            </motion.div>
          </div>
        </div>

        {/* Mobile Bottom Action Button — sits cleanly below the 3D animation image */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-auto flex justify-center pb-2 lg:hidden"
        >
          <a
            href="#pricing"
            className="bg-white px-6 py-3 font-syne text-xs font-bold uppercase tracking-[0.14em] text-[#140b08] shadow-lg transition hover:bg-[#ea580c] hover:text-white"
          >
            Explore Plans →
          </a>
        </motion.div>
      </section>

      {/* 02 / ABOUT US SECTION — Compact & Balanced */}
      <section id="about" className="relative z-20 scroll-mt-16 px-4 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-8">
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#ea580c]" />
            <span className="font-syne text-xs font-bold uppercase tracking-[0.26em] text-[#fde6c4]">
              About Us
            </span>
            <span className="h-[2px] w-8 bg-[#ea580c]" />
          </motion.div>

          <h2 className="mx-auto mt-3 flex max-w-4xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center font-syne text-xl font-bold uppercase leading-[1.15] tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl">
            {['SOFTWARE DEVELOPMENT', 'WEBSITES IN 2–7 DAYS', 'MOBILE APPS'].map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-3"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 bg-[#ea580c]" />
              </motion.span>
            ))}
            {['AI & N8N AUTOMATION', 'BUSINESS CONSULTING'].map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.55, delay: (i + 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-3"
              >
                <span className="text-gradient-machine">{item}</span>
                {i === 0 && <span className="h-1.5 w-1.5 bg-[#f59e0b]" />}
              </motion.span>
            ))}
          </h2>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            {/* Bottom-Left Editorial Delivery Callout + Animated Typewriter Ticker */}
            <motion.div
              initial={{ opacity: 0, x: -48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="border-l-2 border-[#ea580c] pl-4">
                <div className="font-syne text-3xl font-extrabold tracking-tight text-white">
                  2–7 DAYS
                </div>
                <div className="mt-0.5 font-serif-editorial text-lg italic tracking-wide text-slate-300">
                  From concept to launch.
                </div>
              </div>
              <div className="mt-6">
                <TypewriterTicker
                  phrases={[
                    'Software built to last',
                    'Launched in 2–7 days',
                    'Automation without friction',
                    'One studio, every layer',
                  ]}
                  className="font-syne text-sm font-semibold uppercase tracking-[0.08em] text-white"
                />
              </div>
            </motion.div>

            {/* Bottom-Right Transparent Sharp Square About Us Card */}
            <motion.div
              initial={{ opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="rounded-none border border-white/20 bg-transparent p-6 backdrop-blur-[6px] sm:p-8">
                <p className="text-base font-medium leading-relaxed text-white drop-shadow-[0_2px_14px_rgba(2,3,12,0.98)] sm:text-lg">
                  At <span className="font-bold text-[#fde6c4]">HenceBuilt</span>, we build{' '}
                  <span className="font-bold text-white">
                    custom software, professional websites, mobile apps and intelligent business
                    automation
                  </span>
                  . From small businesses and content creators to growing enterprises, we help
                  brands establish their digital presence with websites delivered in just{' '}
                  <span className="font-bold text-[#fde6c4]">2–7 days</span>, depending on project
                  requirements.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    'SOFTWARE DEVELOPMENT',
                    'WEBSITES IN 2–7 DAYS',
                    'MOBILE APPS',
                    'AI & N8N AUTOMATION',
                    'BUSINESS CONSULTING',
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

      {/* 03 / PLANS SECTION — All 4 Exact Plan Packages */}
      <PricingSection onSelectPlan={setSelectedPlan} />

      {/* 04 / BLOG SECTION — Rich Link-Preview Cards */}
      <BlogSection />

      {/* 05 / FAQ SECTION — Expandable Accordion Cards */}
      <FaqSection />

      {/* 04 / CONTACT & FOOTER — 3D Perimeter Wreath Framing CTA */}
      <ContactSection selectedPlan={selectedPlan} />
    </div>
  );
}
