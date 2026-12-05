import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial masked slide-up reveal (RI.Studio style)
 */
export function RevealLine({ children, delay = 0, className = '' }: RevealLineProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface BlurRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Soft editorial blur-in reveal on scroll (matches rikoutaku.work section 02)
 */
export function BlurReveal({ children, delay = 0, className = '' }: BlurRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface TypewriterTickerProps {
  phrases: string[];
  className?: string;
}

/**
 * Live cycling typewriter ticker with blinking #2e3bff cobalt cursor bar
 */
export function TypewriterTicker({ phrases, className = '' }: TypewriterTickerProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    let timeout: number;

    if (!deleting && charCount < current.length) {
      timeout = window.setTimeout(() => setCharCount((c) => c + 1), 52);
    } else if (!deleting && charCount === current.length) {
      timeout = window.setTimeout(() => setDeleting(true), 1900);
    } else if (deleting && charCount > 0) {
      timeout = window.setTimeout(() => setCharCount((c) => c - 1), 28);
    } else {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }

    return () => window.clearTimeout(timeout);
  }, [charCount, deleting, phraseIdx, phrases]);

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <span>{phrases[phraseIdx].slice(0, charCount)}</span>
      <span className="animate-cursor-bar inline-block h-4 w-[2.5px] bg-[#2e3bff]" />
    </div>
  );
}

interface MachineLineProps {
  text: string;
  className?: string;
  showCursor?: boolean;
  delayMs?: number;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_<>';

/**
 * Left-to-right machine-decode / terminal scramble animation — replays every time it scrolls into view
 */
export function MachineLine({
  text,
  className = '',
  showCursor = true,
  delayMs = 0,
}: MachineLineProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(spanRef, { amount: 0.2 });
  const [started, setStarted] = useState(delayMs === 0);
  const [locked, setLocked] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setLocked(0);
      setStarted(delayMs === 0);
      return;
    }
    if (delayMs > 0 && !started) {
      const t = window.setTimeout(() => setStarted(true), delayMs);
      return () => window.clearTimeout(t);
    }
  }, [isInView, delayMs, started]);

  useEffect(() => {
    if (!isInView || !started) return;
    if (locked >= text.length) return;
    const interval = window.setInterval(() => {
      setTick((t) => t + 1);
      setLocked((c) => Math.min(text.length, c + 0.5));
    }, 32);
    return () => window.clearInterval(interval);
  }, [isInView, started, locked, text.length]);

  const lockedCount = Math.floor(locked);
  const rendered = text
    .split('')
    .map((ch, idx) => {
      if (ch === ' ') return ' ';
      if (idx < lockedCount) return ch;
      if (idx < lockedCount + 4) {
        return GLYPHS[(tick + idx * 7) % GLYPHS.length];
      }
      return '';
    })
    .join('');

  return (
    <span ref={spanRef} className={className}>
      {rendered}
      {showCursor && (
        <span className="animate-cursor-bar ml-1 inline-block h-[0.78em] w-[0.09em] translate-y-[0.06em] bg-[#2e3bff]" />
      )}
    </span>
  );
}
