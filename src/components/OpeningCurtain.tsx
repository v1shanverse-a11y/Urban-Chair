import { useEffect, useState } from 'react';
import { ChairScissorsEmblem } from './SalonIcons';

const SESSION_KEY = 'urban_chair_loader_seen_v1';
const WORDMARK = 'URBAN CHAIR';

/**
 * Curtain loading animation (~1.5s visible, hard cap strictly <= 2.3s).
 * Runs once per browser visit session and respects prefers-reduced-motion.
 */
export function OpeningCurtain() {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return 'done';
      }
      return 'idle';
    } catch {
      return 'idle';
    }
  });

  useEffect(() => {
    if (phase === 'done') return;

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access issues in restricted browsers
    }

    // Begin curtain split at 1.45s so full sequence ends at ~2.1s (always <= 2.5s)
    const openTimer = window.setTimeout(() => {
      setPhase('opening');
    }, 1450);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 2150);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhase('done');
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center pointer-events-auto ${
        phase === 'opening' ? 'curtain-opening pointer-events-none' : ''
      }`}
      aria-hidden="true"
      onClick={() => setPhase('opening')}
    >
      {/* Left Split Curtain Panel */}
      <div className="curtain-panel-left absolute inset-y-0 left-0 w-1/2 bg-[#0E0E0E] border-r border-[#C9A45C]/15" />
      {/* Right Split Curtain Panel */}
      <div className="curtain-panel-right absolute inset-y-0 right-0 w-1/2 bg-[#0E0E0E] border-l border-[#C9A45C]/15" />

      {/* Center Emblem + Wordmark */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 transition-opacity duration-300 ${
          phase === 'opening' ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <ChairScissorsEmblem />

        {/* Sweeping Gold Rule */}
        <div className="loader-sweep-line mt-4 mb-5 h-px w-48 sm:w-56 bg-[#C9A45C]" />

        {/* Letter-by-letter fade-in wordmark */}
        <div className="font-display text-2xl sm:text-3xl tracking-[0.28em] text-[#F5EFE3] flex items-center pl-[0.28em]">
          {WORDMARK.split('').map((char, idx) => (
            <span
              key={idx}
              className="loader-letter inline-block"
              style={{ animationDelay: `${0.52 + idx * 0.045}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
