export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  sectionId?: string;
}

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    title: 'HenceBuilt — Websites, Apps & AI Automation for Creators & Businesses',
    description:
      'HenceBuilt builds custom websites, e-commerce stores, mobile apps, software, and AI/n8n business automation for creators and businesses — delivered in 2–7 days.',
    canonical: 'https://www.hencebuilt.in/',
  },
  '/about': {
    title: 'About HenceBuilt — Digital Engineering Studio in Chennai',
    description:
      'Learn how HenceBuilt builds custom software, professional websites, mobile apps, and intelligent business automation in 2–7 days.',
    canonical: 'https://www.hencebuilt.in/about',
    sectionId: 'about',
  },
  '/plans': {
    title: 'Website & Automation Plans — HenceBuilt',
    description:
      'Explore HenceBuilt packages for creators, small businesses, and growing e-commerce brands: Digital Launch, Starter, Business Growth, and Intelligent Commerce.',
    canonical: 'https://www.hencebuilt.in/plans',
    sectionId: 'pricing',
  },
  '/blog': {
    title: 'Creator & Business Growth Blog — HenceBuilt',
    description:
      'Curated guides and resources on creator websites, high-converting landing pages, and brand media kits.',
    canonical: 'https://www.hencebuilt.in/blog',
    sectionId: 'blog',
  },
  '/contact': {
    title: 'Book a Free Consultation — Contact HenceBuilt',
    description:
      'Get in touch with HenceBuilt via our consultation form, WhatsApp (+91 92332 72501), or hello@hencebuilt.in.',
    canonical: 'https://www.hencebuilt.in/contact',
    sectionId: 'contact',
  },
  '/services': {
    title: 'Our Services — Websites, Apps, Custom Software & AI Automation | HenceBuilt',
    description:
      'Full-stack web development, mobile app development, custom business dashboards, and AI/n8n workflow automation by HenceBuilt.',
    canonical: 'https://www.hencebuilt.in/services',
  },
  '/solutions': {
    title: 'Industry Solutions for Creators, Boutiques & Businesses | HenceBuilt',
    description:
      'Tailored digital solutions for content creators, YouTubers, boutiques, gift shops, and service businesses across India.',
    canonical: 'https://www.hencebuilt.in/solutions',
  },
  '/web-development-chennai': {
    title: 'Web Development Company in Chennai — Websites in 2–7 Days | HenceBuilt',
    description:
      'Looking for a fast, modern web development studio in Chennai? HenceBuilt builds responsive websites, e-commerce stores, and WhatsApp automation in 2–7 days.',
    canonical: 'https://www.hencebuilt.in/web-development-chennai',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — HenceBuilt',
    description: 'How HenceBuilt collects, uses, and protects your contact and project inquiry data.',
    canonical: 'https://www.hencebuilt.in/privacy-policy',
  },
  '/terms': {
    title: 'Terms of Service — HenceBuilt',
    description: 'Terms and conditions governing website, software, and automation services by HenceBuilt.',
    canonical: 'https://www.hencebuilt.in/terms',
  },
};

export function applyRouteSeo(pathname: string) {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const meta = ROUTE_SEO[cleanPath] || ROUTE_SEO['/'];

  document.title = meta.title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', meta.description);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', meta.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', meta.description);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', meta.canonical);

  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', meta.canonical);
}

export function navigateTo(path: string) {
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}
