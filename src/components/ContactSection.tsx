import { FormEvent, useState } from 'react';
import { ArrowUp, CheckCircle2, Mail, MessageCircle, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { navigateTo } from '../seo/routes';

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
              {word}{' '}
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
                <div className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-[#fde6c4]">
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

              {/* Dedicated SEO Pages & Legal */}
              <div>
                <div className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-[#fde6c4]">
                  Explore
                </div>
                <ul className="mt-3 space-y-2 font-mono-hud text-xs uppercase tracking-[0.14em] text-slate-300">
                  {[
                    { label: 'Services', href: '/services' },
                    { label: 'Solutions', href: '/solutions' },
                    { label: 'Chennai Web Dev', href: '/web-development-chennai' },
                    { label: 'Privacy Policy', href: '/privacy-policy' },
                    { label: 'Terms', href: '/terms' },
                  ].map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(item.href);
                        }}
                        className="transition hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Contact & Socials */}
              <div>
                <div className="font-syne text-[11px] font-bold uppercase tracking-[0.2em] text-[#fde6c4]">
                  Direct Contact
                </div>
                <ul className="mt-3 space-y-2.5 font-mono-hud text-xs text-slate-200">
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 transition hover:text-[#fde6c4]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#f59e0b]" />
                      {PHONE_DISPLAY}
                    </a>
                  </li>
                  <li>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 break-all transition hover:text-[#fde6c4]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#f59e0b]" />
                      {EMAIL_ADDRESS}
                    </a>
                  </li>
                </ul>

                {/* Official Social Links with Real Brand Logos */}
                <div className="mt-5 flex items-center gap-2.5">
                  <a
                    href="https://www.instagram.com/hence_built/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="HenceBuilt on Instagram"
                    title="Instagram"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/20 bg-[#140b08]/50 text-white transition hover:border-[#ea580c] hover:bg-[#ea580c]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.threads.com/@hence_built"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="HenceBuilt on Threads"
                    title="Threads"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/20 bg-[#140b08]/50 text-white transition hover:border-[#ea580c] hover:bg-[#ea580c]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.youtube.com/channel/UCQYr-2gwCVsU3oz3TMST7ZQ"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="HenceBuilt on YouTube"
                    title="YouTube"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/20 bg-[#140b08]/50 text-white transition hover:border-[#ea580c] hover:bg-[#ea580c]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.facebook.com/profile.php?id=61597726290300"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="HenceBuilt on Facebook"
                    title="Facebook"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/20 bg-[#140b08]/50 text-white transition hover:border-[#ea580c] hover:bg-[#ea580c]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Giant Wordmark Bottom Strip */}
          <div className="mt-10 border-t border-white/10 pt-6 sm:mt-14 sm:pt-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div className="font-syne text-3xl font-extrabold uppercase leading-none tracking-[-0.04em] text-white/15 select-none sm:text-6xl lg:text-7xl">
                HenceBuilt<span className="text-[#ea580c]/75">.</span>
              </div>

              <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
                <span className="font-serif-editorial text-sm italic text-slate-400">
                  © {new Date().getFullYear()} HenceBuilt
                </span>
                <a
                  href="#top"
                  aria-label="Back to top"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/25 text-white transition hover:border-[#ea580c] hover:bg-[#ea580c]"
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
