import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

interface PricingTier {
  index: string;
  name: string;
  subtitle: string;
  price: string;
  maintenance: string;
  popular?: boolean;
  features: string[];
  selectValue: string;
  whatsappText: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    index: '01',
    name: 'Digital Launch',
    subtitle: 'For small businesses and content creators',
    price: '₹7,999',
    maintenance: '+ ₹999/month maintenance',
    features: [
      'Professional one-page website',
      'Mobile-friendly design',
      'Portfolio or service showcase',
      'Instagram and YouTube links',
      'WhatsApp enquiry integration',
    ],
    selectValue: 'Digital Launch (₹7,999 + ₹999/month)',
    whatsappText:
      "Hi HenceBuilt, I'd like to discuss the Digital Launch package (₹7,999 + ₹999/month maintenance).",
  },
  {
    index: '02',
    name: 'Starter',
    subtitle: 'For small businesses and home entrepreneurs',
    price: '₹19,999',
    maintenance: '+ ₹2,499/month maintenance',
    features: [
      'Professional responsive website',
      'Up to 5 pages',
      'WhatsApp enquiry integration',
      'Contact form',
      'Basic SEO setup',
      'Website monitoring',
      '1 hour of monthly minor updates',
    ],
    selectValue: 'Starter (₹19,999 + ₹2,499/month)',
    whatsappText:
      "Hi HenceBuilt, I'd like to discuss the Starter package (₹19,999 + ₹2,499/month maintenance).",
  },
  {
    index: '03',
    name: 'Business Growth',
    subtitle: 'For boutiques, gift shops and growing businesses',
    price: '₹39,999',
    maintenance: '+ ₹5,999/month maintenance',
    popular: true,
    features: [
      'Premium dynamic website',
      'Product catalogue',
      'Supabase database',
      'Custom admin dashboard',
      'Customer enquiry management',
      'WhatsApp integration',
      'Up to 3 standard automation workflows',
      'Database backup monitoring',
      '3 hours of monthly minor updates',
    ],
    selectValue: 'Business Growth (₹39,999 + ₹5,999/month)',
    whatsappText:
      "Hi HenceBuilt, I'd like to discuss the Business Growth package (₹39,999 + ₹5,999/month maintenance).",
  },
  {
    index: '04',
    name: 'Intelligent Commerce',
    subtitle: 'For businesses requiring advanced automation',
    price: '₹79,999',
    maintenance: '+ ₹11,999/month maintenance',
    features: [
      'Complete e-commerce website',
      'Custom business management dashboard',
      'Customer CRM',
      'Order and payment integration',
      'WhatsApp Business API integration',
      'Up to 8 standard n8n workflows',
      'Automated customer follow-ups',
      'Sales analytics',
      'Priority technical support',
      '6 hours of monthly minor updates',
    ],
    selectValue: 'Intelligent Commerce (₹79,999 + ₹11,999/month)',
    whatsappText:
      "Hi HenceBuilt, I'd like to discuss the Intelligent Commerce package (₹79,999 + ₹11,999/month maintenance).",
  },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative z-20 scroll-mt-14 px-4 pb-6 pt-4 sm:px-10 sm:pb-10 sm:pt-6 lg:flex lg:min-h-[calc(100vh-3.5rem)] lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Centered Editorial Header Row — fits cleanly inside 1 viewport */}
        <div className="flex flex-col items-center justify-center gap-2 border-b border-white/15 pb-4 text-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[#ea580c]" />
              <span className="font-syne text-[11px] font-bold uppercase tracking-[0.26em] text-[#fde6c4]">
                Plans &amp; Pricing
              </span>
              <span className="h-[2px] w-8 bg-[#ea580c]" />
            </motion.div>

            <h2 className="mt-2 flex flex-wrap justify-center gap-x-2.5 text-center font-syne text-2xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-white sm:text-4xl">
              {['CHOOSE', 'YOUR'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, x: -32, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {word}{' '}
                </motion.span>
              ))}
              {['GROWTH', 'PLAN'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, x: -32, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: (i + 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient-machine inline-block"
                >
                  {word}{' '}
                </motion.span>
              ))}
            </h2>
          </div>
        </div>

        {/* 4 Compact, Sharp-Cornered Plan Cards — compact on mobile, side-by-side on desktop */}
        <div className="mt-4 grid items-stretch gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, x: -44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`group flex flex-col justify-between rounded-none border p-3.5 backdrop-blur-[8px] transition duration-300 hover:-translate-y-1 sm:p-5 ${
                tier.popular
                  ? 'border-[#ea580c]/75 bg-[#1e100a]/70 shadow-[0_16px_45px_rgba(194,65,12,0.28)]'
                  : 'border-white/20 bg-[#140b08]/55'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-syne text-base font-bold uppercase tracking-tight text-white sm:text-lg">
                    {tier.name}
                  </h3>
                  {tier.popular && (
                    <span className="shrink-0 rounded-none bg-[#ea580c] px-2 py-0.5 font-syne text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-0.5 font-serif-editorial text-[11px] italic text-slate-300 sm:text-xs">
                  {tier.subtitle}
                </p>

                {/* Compact Features List */}
                <ul className="mt-2.5 space-y-1 border-t border-white/15 pt-2.5 sm:mt-3 sm:space-y-1.5 sm:pt-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-1.5 text-[11px] leading-snug text-white sm:gap-2 sm:text-xs"
                    >
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#f59e0b]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sharp Square Action Row */}
              <div className="mt-3 flex items-center justify-between gap-2 pt-1 sm:mt-4">
                <a
                  href="#contact"
                  onClick={() => onSelectPlan(tier.selectValue)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-none bg-white px-3 py-1.5 font-syne text-[10px] font-bold uppercase tracking-[0.12em] text-[#140b08] transition hover:bg-[#ea580c] hover:text-white sm:px-3.5 sm:py-2"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Enquiry
                </a>
                <a
                  href="#contact"
                  onClick={() => onSelectPlan(tier.selectValue)}
                  aria-label={`Enquire about ${tier.name}`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-white/25 text-white transition group-hover:border-[#ea580c] group-hover:bg-[#ea580c]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
