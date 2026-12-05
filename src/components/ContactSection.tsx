import { ArrowUp, ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ContactSectionProps {
  selectedPlan: string;
}

const PHONE_DISPLAY = '+91 94443 67345';
const EMAIL_ADDRESS = 'skpersonal04@gmail.com';

export function ContactSection({ selectedPlan }: ContactSectionProps) {
  const whatsappHref = `https://wa.me/919444367345?text=${encodeURIComponent(
    `Hi Nexova Studio! I would like to discuss ${selectedPlan}.`
  )}`;

  const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    `Project Enquiry — ${selectedPlan}`
  )}`;

  return (
    <section
      id="contact"
      className="relative z-20 scroll-mt-24 bg-transparent px-4 pb-10 pt-16 text-white sm:px-10 sm:pt-28"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Consistent Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3"
        >
          <span className="h-[2px] w-8 bg-[#2e3bff]" />
          <span className="font-syne text-xs font-bold uppercase tracking-[0.26em] text-[#93c5fd]">
            Contact Us
          </span>
          <span className="h-[2px] w-8 bg-[#2e3bff]" />
        </motion.div>

        {/* Consistent Animated Syne Headline */}
        <h2 className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1 text-center font-syne text-4xl font-bold uppercase leading-[1.04] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
          {["LET'S", 'CREATE'].map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, x: -32, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block text-white"
            >
              {word}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, x: -32, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-gradient-machine inline-block"
          >
            TOGETHER
          </motion.span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-4 max-w-xl text-center font-serif-editorial text-lg italic tracking-wide text-slate-300 sm:text-xl"
        >
          Open for project discussions, custom ideas &amp; flexible pricing negotiation — reach out
          anytime.
        </motion.p>

        {/* Direct Click-to-WhatsApp & Click-to-Email Cards */}
        <div className="mx-auto mt-14 grid max-w-3xl gap-5 sm:grid-cols-2">
          {/* Phone / WhatsApp Direct Card */}
          <motion.a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col justify-between rounded-none border border-white/20 bg-[#02030c]/55 p-7 backdrop-blur-[8px] transition duration-300 hover:-translate-y-1 hover:border-[#2e3bff]"
          >
            <div className="flex items-center justify-between">
              <span className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
                Phone / WhatsApp
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-none border border-white/20 text-white transition group-hover:border-[#2e3bff] group-hover:bg-[#2e3bff]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-6 font-mono-hud text-xl font-bold tracking-tight text-white sm:mt-7 sm:text-[1.65rem]">
              {PHONE_DISPLAY}
            </div>

            <div className="mt-4 inline-flex items-center gap-2 font-serif-editorial text-sm italic text-slate-300 transition group-hover:text-white">
              <MessageCircle className="h-4 w-4 text-[#7e8bff]" />
              Click to chat directly on WhatsApp
            </div>
          </motion.a>

          {/* Email Direct Card */}
          <motion.a
            href={mailtoHref}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col justify-between rounded-none border border-white/20 bg-[#02030c]/55 p-7 backdrop-blur-[8px] transition duration-300 hover:-translate-y-1 hover:border-[#2e3bff]"
          >
            <div className="flex items-center justify-between">
              <span className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
                Email
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-none border border-white/20 text-white transition group-hover:border-[#2e3bff] group-hover:bg-[#2e3bff]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-6 break-all font-mono-hud text-lg font-bold tracking-tight text-white sm:mt-7 sm:text-2xl">
              {EMAIL_ADDRESS}
            </div>

            <div className="mt-4 inline-flex items-center gap-2 font-serif-editorial text-sm italic text-slate-300 transition group-hover:text-white">
              <Mail className="h-4 w-4 text-[#7e8bff]" />
              Click to send us an email directly
            </div>
          </motion.a>
        </div>

        {/* Full Architectural Footer — transparent on all screen sizes */}
        <footer className="mt-14 border-t border-white/15 pt-10 sm:mt-20 sm:pt-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
            {/* Brand Column */}
            <div className="max-w-xs">
              <a href="#top" className="inline-flex items-center gap-3">
                <svg viewBox="0 0 42 24" className="h-5 w-9 text-white" fill="none">
                  <circle cx="11" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="11" cy="12" r="2.6" fill="currentColor" />
                  <circle cx="31" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="31" cy="12" r="2.6" fill="#2e3bff" />
                </svg>
                <span className="font-syne text-lg font-bold tracking-tight text-white">
                  NEXOVA<span className="text-[#2e3bff]">.</span>Studio
                </span>
              </a>
              <p className="mt-3 font-serif-editorial text-base italic text-slate-300">
                Websites, Apps &amp; Automation — Built today. Live tomorrow.
              </p>
            </div>

            {/* Side-by-side Flex Group for Navigation & Direct Contact (works cleanly on mobile too!) */}
            <div className="flex flex-wrap justify-between gap-8 sm:gap-16">
              {/* Navigation */}
              <div>
                <div className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
                  Navigation
                </div>
                <ul className="mt-3 space-y-2 font-mono-hud text-xs uppercase tracking-[0.14em] text-slate-300">
                  <li>
                    <a href="#top" className="transition hover:text-white">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="transition hover:text-white">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="transition hover:text-white">
                      Plans
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition hover:text-white">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Direct Contact */}
              <div>
                <div className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
                  Direct Contact
                </div>
                <ul className="mt-3 space-y-2.5 font-mono-hud text-xs text-slate-200">
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 transition hover:text-[#93c5fd]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#7e8bff]" />
                      {PHONE_DISPLAY}
                    </a>
                  </li>
                  <li>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 break-all transition hover:text-[#93c5fd]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#7e8bff]" />
                      {EMAIL_ADDRESS}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Editorial Giant Wordmark Bottom Strip */}
          <div className="mt-10 border-t border-white/10 pt-6 sm:mt-14 sm:pt-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div className="font-syne text-4xl font-extrabold uppercase leading-none tracking-[-0.04em] text-white/15 select-none sm:text-7xl lg:text-8xl">
                NEXOVA<span className="text-[#2e3bff]/60">.</span>
              </div>

              <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
                <span className="font-serif-editorial text-sm italic text-slate-400">
                  © {new Date().getFullYear()} Nexova Studio
                </span>
                <a
                  href="#top"
                  aria-label="Back to top"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/25 text-white transition hover:border-[#2e3bff] hover:bg-[#2e3bff]"
                >
                  <ArrowUp className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
