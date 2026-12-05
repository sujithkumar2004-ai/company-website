import { useState } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  isDarkSection: boolean;
}

const NAV_TABS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'pricing', label: 'Plans', href: '#pricing' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ isDarkSection }: NavbarProps) {
  const [activeTab, setActiveTab] = useState('top');
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-transparent transition-colors duration-500 ${
        isDarkSection ? 'text-white' : 'text-[#111318]'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-6 sm:px-10">
        {/* Left: Minimal line-art mark + NEXOVA.Studio */}
        <motion.a
          href="#top"
          onClick={() => setActiveTab('top')}
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.96 }}
          className="group flex items-center gap-3"
        >
          <svg
            viewBox="0 0 42 24"
            className="h-5 w-9 transition-transform duration-300 group-hover:scale-105"
            fill="none"
          >
            <circle cx="11" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="11" cy="12" r="2.6" fill="currentColor" />
            <circle cx="31" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="31" cy="12" r="2.6" fill="#2e3bff" />
          </svg>
          <span className="font-syne text-[17px] font-bold tracking-tight">
            NEXOVA<span className="text-[#2e3bff]">.</span>Studio
          </span>
        </motion.a>

        {/* Right: Interactive Section Tabs + WhatsApp CTA */}
        <nav
          className="flex items-center gap-5 sm:gap-7"
          onMouseLeave={() => setHoveredTab(null)}
        >
          {NAV_TABS.map((tab) => {
            const isHighlighted = hoveredTab ? hoveredTab === tab.id : activeTab === tab.id;
            return (
              <motion.a
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                onMouseEnter={() => setHoveredTab(tab.id)}
                whileTap={{ scale: 0.92 }}
                className={`relative hidden py-1.5 font-syne text-xs font-semibold uppercase tracking-[0.14em] transition-colors md:inline-block ${
                  isHighlighted ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#2e3bff] via-[#38bdf8] to-[#93c5fd] shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                  />
                )}
              </motion.a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
