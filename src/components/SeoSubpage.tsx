import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { navigateTo } from '../seo/routes';

interface SeoSubpageProps {
  path: string;
}

interface PageConfig {
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  cards: { title: string; desc: string; points: string[] }[];
}

const SUBPAGES: Record<string, PageConfig> = {
  '/services': {
    eyebrow: 'Our Services',
    title: 'DIGITAL ENGINEERING',
    highlight: 'SERVICES',
    intro:
      'From high-converting websites delivered in 2–7 days to custom software, mobile apps, and AI-powered n8n workflows — built end-to-end by HenceBuilt.',
    cards: [
      {
        title: 'Websites & E-Commerce',
        desc: 'Fast, mobile-first websites designed to convert visitors into enquiries and orders.',
        points: ['Delivered in 2–7 days', 'SEO-ready structure', 'WhatsApp & payment integration'],
      },
      {
        title: 'Mobile Apps & Custom Software',
        desc: 'Tailored web apps, admin dashboards, and mobile apps backed by Supabase.',
        points: ['Custom CRM & inventory', 'Real-time analytics', 'Clean role-based dashboards'],
      },
      {
        title: 'AI & n8n Business Automation',
        desc: 'Automate repetitive follow-ups, lead capture, bookings, and reporting.',
        points: ['WhatsApp Business API flows', 'Automated lead routing', '24/7 hands-free workflows'],
      },
    ],
  },
  '/solutions': {
    eyebrow: 'Industry Solutions',
    title: 'BUILT FOR EVERY',
    highlight: 'STAGE OF GROWTH',
    intro:
      'Whether you are a solo creator launching your first digital home or a growing business automating operations, we tailor every build around how you work.',
    cards: [
      {
        title: 'Content Creators & Influencers',
        desc: 'Own your audience beyond social algorithms with a fast personal hub.',
        points: ['Portfolio & media kit', 'Course & digital product sales', 'Brand deal inquiry forms'],
      },
      {
        title: 'Boutiques & Local Businesses',
        desc: 'Turn Instagram DMs into structured orders with a live product catalogue.',
        points: ['Product showcase & search', 'WhatsApp instant checkout', 'Admin dashboard for updates'],
      },
      {
        title: 'Growing Enterprises & Agencies',
        desc: 'Connect your CRM, payments, and customer follow-ups into one automated system.',
        points: ['n8n workflow automation', 'Sales & enquiry analytics', 'Priority technical support'],
      },
    ],
  },
  '/web-development-chennai': {
    eyebrow: 'Chennai Web Development Studio',
    title: 'WEB DEVELOPMENT IN',
    highlight: 'CHENNAI',
    intro:
      'Based in Chennai and serving clients across India and worldwide, HenceBuilt builds fast, SEO-ready business websites, e-commerce stores, and WhatsApp automations in 2–7 days.',
    cards: [
      {
        title: 'Local Expertise, Global Quality',
        desc: 'Direct 1-on-1 collaboration with our engineering team without agency bloat.',
        points: ['Transparent scope & timelines', 'Mobile-first responsive design', '2–7 day launch turnaround'],
      },
      {
        title: 'Built for Google & Conversions',
        desc: 'Clean semantic HTML, fast Vite performance, and clear WhatsApp/form CTAs.',
        points: ['Foundational technical SEO', 'Fast loading on 4G/5G', 'WhatsApp & UPI ready'],
      },
      {
        title: 'Ongoing Maintenance & Growth',
        desc: 'We monitor uptime, handle updates, and scale features as your business grows.',
        points: ['Website monitoring & backups', 'Monthly updates & support', 'Easy upgrades to automation'],
      },
    ],
  },
  '/privacy-policy': {
    eyebrow: 'Legal',
    title: 'PRIVACY',
    highlight: 'POLICY',
    intro:
      'HenceBuilt respects your privacy. This policy explains how we handle information submitted through https://hencebuilt.in.',
    cards: [
      {
        title: 'Information We Collect',
        desc: 'We only collect details you voluntarily submit via our consultation form or WhatsApp.',
        points: ['Name, phone number & email', 'Project requirements & messages', 'No sale of personal data'],
      },
      {
        title: 'How We Use Your Data',
        desc: 'Your details are used solely to respond to your enquiry and deliver requested services.',
        points: ['Project proposals & quotes', 'Client communication & support', 'Contact hello@hencebuilt.in to delete data'],
      },
    ],
  },
  '/terms': {
    eyebrow: 'Legal',
    title: 'TERMS OF',
    highlight: 'SERVICE',
    intro:
      'These terms outline how HenceBuilt delivers websites, software, mobile apps, and automation services.',
    cards: [
      {
        title: 'Project Scope & Delivery',
        desc: 'All deliverables, timelines (typically 2–7 days for standard websites), and pricing are agreed upfront.',
        points: ['Clear proposal before work starts', 'Third-party domain/hosting disclosed', 'Upgrades quoted separately'],
      },
      {
        title: 'Support & Ownership',
        desc: 'Upon full payment, you own your custom website content and branding assets.',
        points: ['Optional monthly maintenance', 'Direct support via WhatsApp & email', 'Questions: hello@hencebuilt.in'],
      },
    ],
  },
};

export function SeoSubpage({ path }: SeoSubpageProps) {
  const page = SUBPAGES[path];
  if (!page) return null;

  return (
    <main className="relative z-20 mx-auto min-h-screen max-w-[1200px] px-4 pb-16 pt-28 text-white sm:px-10">
      <button
        type="button"
        onClick={() => navigateTo('/')}
        className="inline-flex items-center gap-2 font-mono-hud text-xs uppercase tracking-[0.18em] text-[#fde6c4] transition hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </button>

      <div className="mt-6 border-b border-white/15 pb-6">
        <div className="inline-flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#ea580c]" />
          <span className="font-syne text-xs font-bold uppercase tracking-[0.26em] text-[#fde6c4]">
            {page.eyebrow}
          </span>
        </div>

        <h1 className="mt-3 font-syne text-3xl font-extrabold uppercase leading-tight tracking-[-0.02em] sm:text-5xl">
          {page.title} <span className="text-gradient-machine">{page.highlight}</span>
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {page.intro}
        </p>
      </div>

      <div className={`mt-8 grid gap-5 ${page.cards.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
        {page.cards.map((card) => (
          <div
            key={card.title}
            className="rounded-none border border-white/15 bg-[#140b08]/60 p-6 backdrop-blur-[8px]"
          >
            <h2 className="font-syne text-xl font-bold text-white">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{card.desc}</p>
            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
              {card.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-xs text-slate-200">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f59e0b]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-none border border-[#ea580c]/55 bg-[#140b08]/65 p-6 backdrop-blur-[8px]">
        <div>
          <h2 className="font-syne text-lg font-bold uppercase text-white sm:text-xl">
            Ready to build with <span className="text-gradient-machine">HenceBuilt?</span>
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Book a free 1-on-1 consultation or chat directly on WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://wa.me/919233272501"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-syne text-xs font-bold uppercase tracking-[0.14em] text-[#140b08] transition hover:bg-[#ea580c] hover:text-white"
          >
            Chat on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => navigateTo('/contact')}
            className="border border-white/25 px-5 py-2.5 font-syne text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-[#ea580c] hover:bg-[#ea580c]"
          >
            Book Consultation
          </button>
        </div>
      </div>
    </main>
  );
}
