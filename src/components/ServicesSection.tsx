import { ArrowUpRight, Bot, Globe, Smartphone } from 'lucide-react';
import { TiltCard } from './TiltCard';

const SERVICES = [
  {
    icon: Globe,
    tag: '01 • WEB ENGINEERING',
    title: 'Websites & 3D Web Experiences',
    description:
      'High-converting responsive websites, interactive 3D showcases, and blazing-fast landing pages designed to turn Chennai & global visitors into customers.',
    highlights: ['Mobile-first responsive UI', 'Basic & technical SEO setup', 'WhatsApp & lead capture forms'],
    cta: 'View ₹19,999 Starter Plan',
    href: '#pricing',
  },
  {
    icon: Smartphone,
    tag: '02 • APP DEVELOPMENT',
    title: 'Mobile & Web Applications',
    description:
      'Custom Android, iOS, and full-stack web apps engineered for bookings, e-commerce, delivery tracking, and internal business dashboards.',
    highlights: ['Android, iOS & PWA builds', 'Secure cloud API & databases', 'Realtime analytics & notifications'],
    cta: 'Request App Estimate',
    href: '#contact',
  },
  {
    icon: Bot,
    tag: '03 • SMART AUTOMATION',
    title: 'WhatsApp & Workflow Automation',
    description:
      'Eliminate repetitive manual follow-ups with 24/7 WhatsApp enquiry bots, CRM lead pipelines, automated invoicing, and AI-powered customer replies.',
    highlights: ['Instant WhatsApp auto-replies', 'Google Sheets & CRM sync', 'Automated billing & reminders'],
    cta: 'Automate My Business',
    href: '#contact',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <TiltCard
                key={service.title}
                intensity={7}
                className="glass-panel group flex flex-col justify-between rounded-3xl p-7 transition-colors hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/90 to-cyan-500/90 text-white shadow-lg shadow-blue-600/25">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-[11px] font-medium tracking-wider text-cyan-300/80">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={service.href}
                  className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition group-hover:text-white"
                >
                  {service.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
