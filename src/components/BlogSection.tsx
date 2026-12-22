import { ArrowUpRight, FileText, Globe, LayoutTemplate } from 'lucide-react';
import { motion } from 'framer-motion';

interface BlogLinkCard {
  source: string;
  tag: string;
  ctaLabel: string;
  title: string;
  description: string;
  domain: string;
  url: string;
  imageUrl: string;
  gradient: string;
  icon: 'globe' | 'layout' | 'file';
}

const BLOG_LINKS: BlogLinkCard[] = [
  {
    source: 'Webflow',
    tag: 'Blog',
    ctaLabel: 'Read guide',
    title: 'Why every digital creator needs a powerful website',
    description:
      'Learn why owning your own website gives creators full control over their brand, audience, and monetization beyond social algorithms.',
    domain: 'webflow.com',
    url: 'https://webflow.com/blog/why-every-digital-creator-needs-a-powerful-website',
    imageUrl:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwebflow.com%2Fblog%2Fwhy-every-digital-creator-needs-a-powerful-website?w=800',
    gradient: 'from-[#ea580c] via-[#c2410c] to-[#7c2d12]',
    icon: 'globe',
  },
  {
    source: 'Kit',
    tag: 'Resources',
    ctaLabel: 'Explore',
    title: 'Build high-converting landing pages for your creator brand',
    description:
      'See how focused landing pages help creators capture emails, promote digital products, and turn followers into loyal subscribers.',
    domain: 'kit.com',
    url: 'https://kit.com/resources/blog/new-landing-page-builder',
    imageUrl: 'https://media.kit.com/2026/05/BLOG-HERO-Landing-pages-scaled.png',
    gradient: 'from-[#f59e0b] via-[#d97706] to-[#9a3412]',
    icon: 'layout',
  },
  {
    source: 'Heartbeat',
    tag: 'Template',
    ctaLabel: 'Start free',
    title: 'Media kit template for creators, plus 14 real examples',
    description:
      'A free media kit template for creators, 14 real creator media kits, and a rate card guide built to help you land brand deals.',
    domain: 'www.heartbeat.chat',
    url: 'https://www.heartbeat.chat/templates/media-kit',
    imageUrl:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.heartbeat.chat%2Ftemplates%2Fmedia-kit?w=800',
    gradient: 'from-[#fb923c] via-[#c2410c] to-[#4c1d95]',
    icon: 'file',
  },
];

function CardIcon({ type }: { type: BlogLinkCard['icon'] }) {
  if (type === 'globe') return <Globe className="h-11 w-11 text-[#140b08]" strokeWidth={1.75} />;
  if (type === 'layout')
    return <LayoutTemplate className="h-11 w-11 text-[#140b08]" strokeWidth={1.75} />;
  return <FileText className="h-11 w-11 text-[#140b08]" strokeWidth={1.75} />;
}

export function BlogSection() {
  return (
    <section id="blog" className="relative z-20 scroll-mt-16 px-4 pb-8 pt-6 sm:px-10 sm:pb-16 sm:pt-10">
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Centered Section Header */}
        <div className="flex flex-col items-center justify-center gap-2 border-b border-white/15 pb-5 text-center">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#ea580c]" />
            <span className="font-syne text-[11px] font-bold uppercase tracking-[0.26em] text-[#fde6c4]">
              Creator Resources
            </span>
            <span className="h-[2px] w-8 bg-[#ea580c]" />
          </motion.div>

          <h2 className="mt-2 flex flex-wrap justify-center gap-x-2.5 text-center font-syne text-2xl font-bold uppercase leading-[1.05] tracking-[-0.02em] text-white sm:gap-x-3 sm:text-5xl">
            <span>FEATURED </span>
            <span className="text-gradient-machine">BLOGS</span>
          </h2>
        </div>

        {/* 3 Rich Link-Preview Cards */}
        <div className="mt-4 grid gap-3.5 sm:mt-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_LINKS.map((item, idx) => (
            <motion.a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-none border border-white/15 bg-[#140b08]/75 shadow-[0_16px_44px_rgba(0,0,0,0.45)] backdrop-blur-[8px] transition hover:border-[#ea580c]/80"
            >
              {/* Top Preview Banner — Real Article Thumbnail with Gradient Fallback */}
              <div
                className={`relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br sm:h-48 ${item.gradient}`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fde6c4]/95 shadow-[0_14px_30px_rgba(0,0,0,0.3)] sm:h-20 sm:w-20">
                  <CardIcon type={item.icon} />
                </div>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Dark Brand Strip below Banner */}
              <div className="flex items-center justify-between bg-[#0a0604] px-3.5 py-2 sm:px-4 sm:py-2.5">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs">
                  <span className="font-syne font-bold text-white">{item.source}</span>
                  <span className="text-white/25">|</span>
                  <span className="font-mono-hud text-[10px] text-slate-400 sm:text-[11px]">
                    {item.tag}
                  </span>
                </div>
                <span className="rounded-sm bg-white px-2 py-0.5 font-syne text-[9px] font-bold text-[#140b08] transition group-hover:bg-[#ea580c] group-hover:text-white sm:px-2.5 sm:py-1 sm:text-[10px]">
                  {item.ctaLabel}
                </span>
              </div>

              {/* Card Title, Description & Domain */}
              <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                <div>
                  <h3 className="font-syne text-sm font-bold leading-snug text-white transition group-hover:text-[#fde6c4] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:mt-2.5 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-2.5 sm:mt-5 sm:pt-3.5">
                  <span className="truncate font-mono-hud text-xs text-[#fde6c4]/90 underline decoration-[#ea580c]/60 underline-offset-4">
                    {item.domain}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f59e0b]" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
