import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    num: '01',
    question: 'What services does HenceBuilt offer?',
    answer:
      'We build professional websites, e-commerce stores, mobile applications, custom software, business dashboards and AI-powered automation solutions.',
  },
  {
    num: '02',
    question: 'How long does it take to build a website?',
    answer:
      'Most standard websites are delivered within 2–7 days after receiving your content and requirements. Complex projects may require additional time.',
  },
  {
    num: '03',
    question: 'How much does a website cost?',
    answer:
      'Pricing depends on your business requirements, features and customisation. Explore our pricing plans or book a free consultation for a personalised quote.',
  },
  {
    num: '04',
    question: 'Do you build websites for small businesses and content creators?',
    answer:
      'Absolutely! We create affordable websites for entrepreneurs, freelancers, influencers, YouTubers and small businesses looking to establish their online presence.',
  },
  {
    num: '05',
    question: 'Why do I need a website if I already have Instagram?',
    answer:
      'A website gives you greater control over your brand, helps customers discover you through Google and provides a dedicated space for enquiries, bookings, collaborations and sales.',
  },
  {
    num: '06',
    question: 'Can I update my website myself?',
    answer:
      'Yes. Depending on your plan, we provide a user-friendly admin dashboard to manage products, content, enquiries and other information without coding knowledge.',
  },
  {
    num: '07',
    question: 'Do you provide domain and hosting services?',
    answer:
      'We assist with domain registration, hosting and deployment. Any additional infrastructure or third-party charges will be communicated before development begins.',
  },
  {
    num: '08',
    question: 'What does monthly maintenance include?',
    answer:
      'Monthly maintenance includes website monitoring, technical support, routine updates and minor content changes based on your selected plan.',
  },
  {
    num: '09',
    question: 'Can you automate my business operations?',
    answer:
      'Yes. We build automated workflows for customer enquiries, lead management, appointment bookings, order processing, follow-ups and reporting using AI, APIs and n8n.',
  },
  {
    num: '10',
    question: 'Can you integrate WhatsApp and online payments?',
    answer:
      'Yes. We can integrate WhatsApp Business, UPI and supported payment gateways based on your requirements and provider approvals.',
  },
  {
    num: '11',
    question: 'Will my website be mobile-friendly and SEO-ready?',
    answer:
      'Yes. We design responsive websites for mobile, tablet and desktop devices, with foundational SEO to improve search engine discoverability.',
  },
  {
    num: '12',
    question: 'Can I upgrade my plan later?',
    answer:
      'Absolutely. You can add new features, automation, dashboards and integrations as your business grows. We’ll provide a quote before making changes.',
  },
  {
    num: '13',
    question: 'Do you work with clients outside Chennai?',
    answer:
      'Yes. We work remotely with businesses and creators across India and internationally.',
  },
  {
    num: '14',
    question: 'How do I get started?',
    answer:
      "Book a free consultation or contact us through WhatsApp. We'll understand your requirements, recommend a suitable solution and share a clear project proposal.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative z-20 scroll-mt-14 px-4 pb-6 pt-4 sm:px-10 sm:pb-8 sm:pt-6 lg:flex lg:min-h-[calc(100vh-3.5rem)] lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Compact Centered Header */}
        <div className="flex flex-col items-center justify-center gap-1 border-b border-white/15 pb-3 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-7 bg-[#ea580c]" />
            <span className="font-syne text-[10px] font-bold uppercase tracking-[0.26em] text-[#fde6c4]">
              FAQ
            </span>
            <span className="h-[2px] w-7 bg-[#ea580c]" />
          </motion.div>

          <h2 className="mt-1 flex flex-wrap justify-center gap-x-2 text-center font-syne text-xl font-bold uppercase leading-[1.08] tracking-[-0.02em] text-white sm:gap-x-2.5 sm:text-4xl">
            <span>FREQUENTLY ASKED </span>
            <span className="text-gradient-machine">QUESTIONS</span>
          </h2>
        </div>

        {/* Compact 2-Column Expandable Accordion Grid — all 14 items + CTA fit in 1 viewport */}
        <div className="mt-4 grid items-start gap-2 lg:grid-cols-2">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.num}
                className={`rounded-none border backdrop-blur-[8px] transition-colors duration-300 ${
                  isOpen
                    ? 'border-[#ea580c]/75 bg-[#1c0f0a]/75 shadow-[0_10px_28px_rgba(234,88,12,0.16)]'
                    : 'border-white/15 bg-[#140b08]/50 hover:border-white/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left sm:gap-3 sm:px-4"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-hud text-[11px] font-semibold tracking-[0.14em] text-[#fde6c4]">
                      {item.num}.
                    </span>
                    <span className="font-syne text-xs font-bold leading-snug text-white sm:text-[13px]">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center border transition-all duration-300 ${
                      isOpen
                        ? 'rotate-45 border-[#ea580c] bg-[#ea580c] text-white'
                        : 'border-white/15 text-[#ea580c]'
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/10 px-4 pb-3 pt-2 text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Compact Still Have Questions CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 flex flex-col items-center justify-between gap-3 rounded-none border border-[#ea580c]/55 bg-[#140b08]/60 px-5 py-3.5 text-center backdrop-blur-[8px] sm:flex-row sm:px-7 sm:text-left"
        >
          <div>
            <h3 className="font-syne text-base font-extrabold uppercase tracking-[0.04em] text-white sm:text-lg">
              Still Have <span className="text-gradient-machine">Questions?</span>
            </h3>
            <p className="mt-0.5 font-serif-editorial text-xs italic text-slate-300 sm:text-sm">
              Let&apos;s discuss your ideas and find the right solution for your business.
            </p>
          </div>

          <a
            href="https://wa.me/919233272501"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-none bg-white px-5 py-2.5 font-syne text-[11px] font-bold uppercase tracking-[0.14em] text-[#140b08] transition hover:bg-[#ea580c] hover:text-white sm:w-auto"
          >
            Book a Free Consultation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
