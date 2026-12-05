import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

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
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-transparent transition-colors duration-500 ${
        isDarkSection ? 'text-white' : 'text-[#111318]'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:h-[74px] sm:px-10">
        {/* Left: Minimal line-art mark + NEXOVA.Studio */}
        <motion.a
          href="#top"
          onClick={() => {
            setActiveTab('top');
            setMobileOpen(false);
          }}
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.96 }}
          className="group flex items-center gap-2.5 sm:gap-3"
        >
          <svg
            viewBox="0 0 42 24"
            className="h-4 w-8 transition-transform duration-300 group-hover:scale-105 sm:h-5 sm:w-9"
            fill="none"
          >
            <circle cx="11" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="11" cy="12" r="2.6" fill="currentColor" />
            <circle cx="31" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="31" cy="12" r="2.6" fill="#2e3bff" />
          </svg>
          <span className="font-syne text-[15px] font-bold tracking-tight sm:text-[17px]">
            NEXOVA<span className="text-[#2e3bff]">.</span>Studio
          </span>
        </motion.a>

        {/* Desktop Interactive Section Tabs */}
        <nav
          className="hidden items-center gap-7 md:flex"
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
                className={`relative py-1.5 font-syne text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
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

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/20 bg-[#02030c]/60 text-white backdrop-blur-md md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="border-b border-white/15 bg-[#02030c]/92 px-6 pb-6 pt-3 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_TABS.map((tab) => (
                <a
                  key={tab.id}
                  href={tab.href}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileOpen(false);
                  }}
                  className={`border-b border-white/10 py-2.5 font-syne text-sm font-bold uppercase tracking-[0.18em] transition ${
                    activeTab === tab.id ? 'text-[#93c5fd]' : 'text-white hover:text-[#93c5fd]'
                  }`}
                >
                  {tab.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
