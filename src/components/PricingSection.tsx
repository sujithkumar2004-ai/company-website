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
      'Hi Nexova Studio! I am interested in the Starter package (₹19,999 + ₹2,499/month maintenance).',
  },
  {
    index: '02',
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
      'Hi Nexova Studio! I am interested in the Business Growth package (₹39,999 + ₹5,999/month maintenance).',
  },
  {
    index: '03',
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
      'Hi Nexova Studio! I am interested in the Intelligent Commerce package (₹79,999 + ₹11,999/month maintenance).',
  },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative z-20 scroll-mt-24 px-4 pb-10 pt-10 sm:px-10"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Compact Editorial Header Row — fits cleanly inside 1 viewport */}
        <div className="flex flex-col justify-between gap-3 border-b border-white/15 pb-4 md:flex-row md:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[#2e3bff]" />
              <span className="font-syne text-[11px] font-bold uppercase tracking-[0.26em] text-[#93c5fd]">
                Plans &amp; Pricing
              </span>
            </motion.div>

            <h2 className="mt-2 flex flex-wrap gap-x-2.5 font-syne text-2xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-white sm:text-4xl">
              {['CHOOSE', 'YOUR'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, x: -32, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {word}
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
                  {word}
                </motion.span>
              ))}
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-sm font-serif-editorial text-lg italic leading-snug text-slate-300"
          >
            Transparent pricing for websites, custom dashboards, and automated workflows.
          </motion.p>
        </div>

        {/* 3 Compact, Sharp-Cornered Pricing Cards — fit cleanly on one single screen */}
        <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, x: -44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`group flex flex-col justify-between rounded-none border p-4 backdrop-blur-[8px] transition duration-300 hover:-translate-y-1 sm:p-5 ${
                tier.popular
                  ? 'border-[#2e3bff]/70 bg-[#060b1d]/65 shadow-[0_16px_45px_rgba(46,59,255,0.2)]'
                  : 'border-white/20 bg-[#02030c]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-hud text-[10px] tracking-[0.16em] text-slate-400">
                    {tier.index}
                  </span>
                  {tier.popular && (
                    <span className="rounded-none bg-[#2e3bff] px-2 py-0.5 font-syne text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                      Popular
                    </span>
                  )}
                </div>

                <h3 className="mt-1.5 font-syne text-lg font-bold uppercase tracking-tight text-white">
                  {tier.name}
                </h3>
                <p className="mt-0.5 font-serif-editorial text-xs italic text-slate-300">
                  {tier.subtitle}
                </p>

                {/* Compact Price Block */}
                <div className="mt-3 border-y border-white/15 py-2.5">
                  <div className="font-mono-hud text-2xl font-bold tracking-tight text-gradient-machine">
                    {tier.price}
                  </div>
                  <div className="mt-0.5 font-mono-hud text-[10px] font-medium text-[#93c5fd]">
                    {tier.maintenance}
                  </div>
                </div>

                {/* Compact Features List */}
                <ul className="mt-3 space-y-1.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-snug text-white"
                    >
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#7e8bff]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sharp Square Action Row */}
              <div className="mt-4 flex items-center justify-between gap-2 pt-1">
                <a
                  href={`https://wa.me/919444367345?text=${encodeURIComponent(tier.whatsappText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-none bg-white px-3.5 py-2 font-syne text-[10px] font-bold uppercase tracking-[0.1em] text-[#06080f] transition hover:bg-slate-200"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href="#contact"
                  onClick={() => onSelectPlan(tier.selectValue)}
                  aria-label={`Enquire about ${tier.name}`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-white/25 text-white transition group-hover:border-[#2e3bff] group-hover:bg-[#2e3bff]"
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
