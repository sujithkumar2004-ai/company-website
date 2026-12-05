import { Clock, Layers, MapPin, Rocket, ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Chennai Discovery Call',
    desc: 'We understand your business goals, target customers, and WhatsApp enquiry workflow.',
  },
  {
    num: '02',
    title: '3D & UI Design Prototype',
    desc: 'You preview your interactive responsive layout before we write production code.',
  },
  {
    num: '03',
    title: 'Build, SEO & Automation',
    desc: 'We develop your site, app, or automation with WhatsApp integration and SEO setup.',
  },
  {
    num: '04',
    title: 'Launch & Monthly Care',
    desc: '24/7 website monitoring plus 1 hour of monthly minor updates so your site stays fresh.',
  },
];

export function ChennaiHubSection() {
  return (
    <section id="chennai" className="relative border-y border-cyan-400/10 bg-[#040917]/70 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Chennai Info */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <MapPin className="h-3.5 w-3.5" />
              Based in Chennai, Tamil Nadu
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Local Chennai Tech Partner, Built for Real Business Growth
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Operating from Chennai&apos;s OMR &amp; Guindy innovation corridor, we partner closely
              with small businesses, home entrepreneurs, clinics, boutiques, and growing startups
              across Anna Nagar, Adyar, Velachery, T. Nagar, OMR, and pan-India.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass-panel rounded-2xl p-4">
                <Clock className="h-5 w-5 text-cyan-400" />
                <div className="mt-2 font-display text-2xl font-bold text-white">7 Days</div>
                <div className="text-xs text-slate-400">Typical Starter Launch</div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <ShieldCheck className="h-5 w-5 text-cyan-400" />
                <div className="mt-2 font-display text-2xl font-bold text-white">99.9%</div>
                <div className="text-xs text-slate-400">Active Site Monitoring</div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <Layers className="h-5 w-5 text-cyan-400" />
                <div className="mt-2 font-display text-2xl font-bold text-white">3-in-1</div>
                <div className="text-xs text-slate-400">Web • Apps • Automation</div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <Rocket className="h-5 w-5 text-cyan-400" />
                <div className="mt-2 font-display text-2xl font-bold text-white">100%</div>
                <div className="text-xs text-slate-400">Transparent INR Pricing</div>
              </div>
            </div>
          </div>

          {/* Right 4-Step Process */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="glass-panel rounded-3xl p-6 transition hover:border-cyan-400/35"
                >
                  <span className="font-mono text-xs font-bold tracking-widest text-cyan-400">
                    STEP {step.num}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
