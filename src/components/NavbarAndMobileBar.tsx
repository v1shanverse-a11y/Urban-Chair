import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { buildPhoneHref } from '../utils/salonTime';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#bridal', label: 'Bridal' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#team', label: 'Team' },
  { href: '#visit', label: 'Visit' },
];

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
}

/**
 * Top navigation following the strict 3-zone contract:
 * [Single wordmark] — [5 single-line nav links] — [1 primary CTA]
 */
export function Navbar({ onOpenBooking }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#0E0E0E]/96 backdrop-blur-md border-[#C9A45C]/30'
          : 'bg-[#0E0E0E] border-[#C9A45C]/20'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 md:h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl tracking-[0.2em] text-[#F5EFE3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A45C] focus-visible:outline-offset-4"
        >
          URBAN CHAIR
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[13px] tracking-wide text-[#F5EFE3]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#F5EFE3] hover:border-[#C9A45C] transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden md:inline-flex btn-gold-sweep items-center justify-center whitespace-nowrap shrink-0 min-h-[40px] px-5 text-xs font-medium tracking-[0.12em] uppercase text-[#0E0E0E] bg-[#C9A45C] hover:bg-[#d6b46e] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5EFE3]"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden w-11 h-11 -mr-2 flex items-center justify-center text-[#F5EFE3] hover:text-[#C9A45C] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#0E0E0E] border-t border-[#C9A45C]/25 px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-[#F5EFE3]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-[46px] flex items-center justify-between text-base text-[#F5EFE3] hover:text-[#C9A45C] transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-[#C9A45C]/70 text-xs" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#F5EFE3]/65">
            Open 10 am – 9 pm · Closed Tuesdays
          </p>
        </nav>
      )}
    </header>
  );
}

/**
 * Mobile sticky bottom action bar with "Call" and "Book Appointment".
 * Height kept compact (52px) so combined top+bottom sticky chrome stays < 15% on mobile.
 */
export function MobileBottomBar({ onOpenBooking }: NavbarProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-[52px] bg-[#0E0E0E] border-t border-[#C9A45C]/40 grid grid-cols-2">
      <a
        href={buildPhoneHref()}
        className="flex items-center justify-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#F5EFE3] border-r border-[#C9A45C]/25 active:bg-[#1a1815] focus-visible:outline-2 focus-visible:outline-[#C9A45C] focus-visible:outline-offset-[-2px]"
      >
        <Phone className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
        <span>Call</span>
      </a>
      <button
        type="button"
        onClick={() => onOpenBooking()}
        className="flex items-center justify-center text-xs font-medium tracking-[0.12em] uppercase text-[#0E0E0E] bg-[#C9A45C] active:bg-[#b8944c] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5EFE3] focus-visible:outline-offset-[-2px]"
      >
        <span>Book Appointment</span>
      </button>
    </div>
  );
}
