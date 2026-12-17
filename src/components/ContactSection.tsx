import { FormEvent, useState } from 'react';
import { ArrowUp, CheckCircle2, Mail, MessageCircle, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

interface ContactSectionProps {
  selectedPlan: string;
}

const PHONE_DISPLAY = '+91 92332 72501';
const EMAIL_ADDRESS = 'hello@hencebuilt.in';

export function ContactSection({ selectedPlan }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [question, setQuestion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = `https://wa.me/919233272501?text=${encodeURIComponent(
    `Hi HenceBuilt, I'd like to discuss a project. We're looking for help with ${selectedPlan}.`
  )}`;

  const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    `Project enquiry for HenceBuilt — ${selectedPlan}`
  )}`;

  const buildFormWhatsAppHref = () => {
    const text = [
      'Hi HenceBuilt! I would like to book a free consultation:',
      `Name: ${name || 'Not specified'}`,
      `Phone: ${phone || 'Not specified'}`,
      `Email: ${email || 'Not specified'}`,
      `Plan: ${selectedPlan}`,
      `Details: ${question || 'General consultation'}`,
    ].join('\n');
    return `https://wa.me/919233272501?text=${encodeURIComponent(text)}`;
  };

  const buildFormMailtoHref = () => {
    const body = [
      `Name: ${name || 'Not specified'}`,
      `Phone: ${phone || 'Not specified'}`,
      `Email: ${email || 'Not specified'}`,
      `Plan: ${selectedPlan}`,
      '',
      `Consultation Details:`,
      question || 'General consultation',
    ].join('\n');
    return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
      `Consultation request for HenceBuilt from ${name || 'Website Visitor'}`
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch(`https://formsubmit.co/ajax/${EMAIL_ADDRESS}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New HenceBuilt Consultation: ${name}`,
          _template: 'table',
          Name: name,
          Phone: phone,
          Email: email,
          Plan: selectedPlan,
          Details: question,
        }),
      });
    } catch {
      // Fallback: user can still confirm directly on WhatsApp or Email below
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-20 scroll-mt-14 bg-transparent px-4 pb-6 pt-6 text-white sm:px-10 sm:pb-10 sm:pt-12"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Consistent Eyebrow — centered */}
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3"
        >
          <span className="h-[2px] w-8 bg-[#ea580c]" />
          <span className="font-syne text-xs font-bold uppercase tracking-[0.26em] text-[#fde6c4]">
            Free Consultation
          </span>
          <span className="h-[2px] w-8 bg-[#ea580c]" />
        </motion.div>

        {/* Consistent Animated Syne Headline — centered */}
        <h2 className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-center font-syne text-3xl font-bold uppercase leading-[1.04] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
          {['BOOK', 'A'].map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 20, scale: 0.92, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block text-white"
            >
              {word}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, y: 20, scale: 0.92, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-gradient-machine inline-block"
          >
            CONSULTATION
          </motion.span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-2.5 max-w-xl text-center font-serif-editorial text-base italic tracking-wide text-slate-300 sm:text-lg"
        >
          Tell us how your business works today — we&apos;ll map out the right website, app, or
          automation plan together.
        </motion.p>

        {/* Centered Consulting Form — sleek translucent glass so 3D Cube Matrix shines through */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-[560px] rounded-none border border-white/25 bg-[#140b08]/25 p-4 backdrop-blur-[5px] sm:p-6"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-syne text-xs font-bold uppercase tracking-[0.2em] text-[#fde6c4]">
                Project Consultation
              </span>
              <span className="font-mono-hud text-[10px] uppercase tracking-[0.14em] text-slate-400">
                1-on-1 with HenceBuilt
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name *"
                className="w-full rounded-none border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#ea580c]"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number *"
                className="w-full rounded-none border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#ea580c]"
              />
            </div>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address *"
              className="w-full rounded-none border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#ea580c]"
            />

            <textarea
              rows={3}
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Tell us about your business, what you want to build (website, app, or automation), and your timeline..."
              className="w-full rounded-none border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#ea580c]"
            />

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-white px-5 py-3 font-syne text-xs font-bold uppercase tracking-[0.16em] text-[#140b08] transition hover:bg-[#ea580c] hover:text-white disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? 'Sending Request...' : 'Request Free Consultation'}
            </button>
          </form>
        </motion.div>

        {/* Big Centered Confirmation Pop-Up Modal */}
        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#030510]/85 px-4 backdrop-blur-md"
              onClick={() => setSubmitted(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-xl border border-[#ea580c]/70 bg-[#160c08] p-8 text-center shadow-[0_0_80px_rgba(234,88,12,0.35)] sm:p-12"
              >
                <button
                  type="button"
                  aria-label="Close popup"
                  onClick={() => setSubmitted(false)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/15 text-slate-300 transition hover:border-white hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>

                <CheckCircle2 className="mx-auto h-14 w-14 text-[#f59e0b]" />

                <h3 className="mt-5 font-syne text-3xl font-extrabold uppercase leading-tight tracking-tight text-gradient-machine sm:text-4xl">
                  Consultation Request Sent
                </h3>

                <p className="mx-auto mt-3 max-w-md font-serif-editorial text-lg italic leading-relaxed text-slate-200 sm:text-xl">
                  Thanks, <span className="text-white">{name || 'friend'}</span>. We&apos;ve
                  received your details and will reach out shortly — or message us directly below.
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={buildFormWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-white px-6 py-3.5 font-syne text-xs font-bold uppercase tracking-[0.14em] text-[#030510] transition hover:bg-[#2e3bff] hover:text-white sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirm on WhatsApp
                  </a>
                  <a
                    href={buildFormMailtoHref()}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-none border border-white/25 px-6 py-3.5 font-syne text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-[#2e3bff] hover:bg-[#2e3bff]/20 sm:w-auto"
                  >
                    <Mail className="h-4 w-4" />
                    Send via Email
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full Architectural Footer — transparent on all screen sizes */}
        <footer className="mt-14 border-t border-white/15 pt-10 sm:mt-20 sm:pt-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
            {/* Brand Column */}
            <div className="max-w-xs">
              <a href="#top" className="inline-flex items-center text-white">
                <BrandLogo />
              </a>
              <p className="mt-3 font-serif-editorial text-base italic text-slate-300">
                Built around how your business works.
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
                    <a href="#blog" className="transition hover:text-white">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="transition hover:text-white">
                      FAQ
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
              <div className="font-syne text-3xl font-extrabold uppercase leading-none tracking-[-0.04em] text-white/15 select-none sm:text-6xl lg:text-7xl">
                HenceBuilt<span className="text-[#2e3bff]/60">.</span>
              </div>

              <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
                <span className="font-serif-editorial text-sm italic text-slate-400">
                  © {new Date().getFullYear()} HenceBuilt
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
