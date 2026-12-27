import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import {
  FALLBACK_OFFER,
  FALLBACK_SERVICES,
  SALON_CONFIG,
  SAMPLE_REVIEWS,
  type OfferBanner,
  type SalonService,
  type ServiceCategory,
} from './config/salonConfig';
import { loadSalonSheetData } from './utils/sheetLoader';
import { formatInr } from './utils/salonTime';
import { OpeningCurtain } from './components/OpeningCurtain';
import { MobileBottomBar, Navbar } from './components/NavbarAndMobileBar';
import { CountUpNumber, GoldDivider, ScrollReveal } from './components/RevealPrimitives';
import { ServiceCategoryIcon } from './components/SalonIcons';
import { OwnerSheetGuide } from './components/OwnerSheetGuide';
import { BookingModal } from './components/BookingModal';
import {
  BridalSection,
  GallerySection,
  ReviewsSection,
  TeamSection,
  VisitUsSection,
} from './components/SalonSections';

type ServiceTab = 'All' | ServiceCategory;
const SERVICE_TABS: ServiceTab[] = ['All', 'Men', 'Women', 'Unisex'];

export default function App() {
  const [services, setServices] = useState<SalonService[]>(FALLBACK_SERVICES);
  const [offer, setOffer] = useState<OfferBanner>(FALLBACK_OFFER);
  const [activeTab, setActiveTab] = useState<ServiceTab>('All');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string>('');

  useEffect(() => {
    let active = true;
    loadSalonSheetData().then((result) => {
      if (!active) return;
      setServices(result.services);
      setOffer(result.offer);
    });
    return () => {
      active = false;
    };
  }, []);

  const popularServices = useMemo(
    () => services.filter((s) => s.popular).slice(0, 4),
    [services]
  );

  const visibleServices = useMemo(() => {
    if (activeTab === 'All') return services;
    return services.filter((s) => s.category === activeTab);
  }, [services, activeTab]);

  const openBooking = (serviceName?: string) => {
    setBookingService(serviceName ?? '');
    setBookingOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F5EFE3] text-[#0E0E0E] pb-[52px] md:pb-0">
      <OpeningCurtain />
      <Navbar onOpenBooking={openBooking} />

      <main>
        {/* ================================================================
            1. HERO — Obsidian canvas with editorial salon backdrop
        ================================================================ */}
        <section className="relative bg-[#0E0E0E] text-[#F5EFE3] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={SALON_CONFIG.images.hero}
              alt="Minimalist luxury salon interior with a matte black styling chair and brass arched mirror"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0E] via-[#0E0E0E]/82 to-[#0E0E0E]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-[#0E0E0E]/45" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
            <div className="max-w-2xl space-y-6">
              <p
                className="hero-reveal text-xs tracking-[0.22em] uppercase text-[#C9A45C]"
                style={{ animationDelay: '0.08s' }}
              >
                Unisex Salon · Est. 4 Years Ago
              </p>

              <h1
                className="hero-reveal font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.03] tracking-[-0.01em] text-balance"
                style={{ animationDelay: '0.18s' }}
              >
                <span className="hero-shimmer">
                  Clear prices. Quiet luxury. Everyday craft.
                  <span
                    aria-hidden="true"
                    className="hero-shimmer-glint absolute inset-0 select-none"
                  >
                    Clear prices. Quiet luxury. Everyday craft.
                  </span>
                </span>
              </h1>

              <p
                className="hero-reveal text-base sm:text-lg text-[#F5EFE3]/82 max-w-xl leading-relaxed"
                style={{ animationDelay: '0.28s' }}
              >
                Haircuts, colour, spa rituals, facials, and bridal makeup in a calm unisex studio. Check starting prices upfront and book your slot on WhatsApp.
              </p>

              <div
                className="hero-reveal flex flex-wrap items-center gap-4 pt-2"
                style={{ animationDelay: '0.38s' }}
              >
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="btn-gold-sweep min-h-[48px] px-7 bg-[#C9A45C] text-[#0E0E0E] text-xs font-medium tracking-[0.14em] uppercase inline-flex items-center gap-2 hover:bg-[#d6b46e] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5EFE3]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </button>
                <a
                  href="#services"
                  className="min-h-[48px] px-4 text-xs font-medium tracking-[0.14em] uppercase text-[#F5EFE3] border-b border-[#C9A45C]/60 hover:border-[#C9A45C] inline-flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
                >
                  <span>View Prices</span>
                  <ArrowDownRight className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Full-width hairline fact strip below hero copy */}
            <div
              className="hero-reveal mt-16 pt-6 border-t border-[#C9A45C]/28 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm"
              style={{ animationDelay: '0.48s' }}
            >
              <div>
                <p className="font-display text-3xl text-[#F5EFE3] leading-none">
                  <CountUpNumber target={SALON_CONFIG.yearsOpen} /> years
                </p>
                <p className="text-xs text-[#F5EFE3]/68 mt-1.5">Serving guests</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#F5EFE3] leading-none">
                  <CountUpNumber target={SALON_CONFIG.staffCount} /> experts
                </p>
                <p className="text-xs text-[#F5EFE3]/68 mt-1.5">Dedicated salon team</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#F5EFE3] leading-none tabular-nums">
                  10 am – 9 pm
                </p>
                <p className="text-xs text-[#F5EFE3]/68 mt-1.5">Closed Tuesdays</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#F5EFE3] leading-none tabular-nums">
                  From ₹250
                </p>
                <p className="text-xs text-[#F5EFE3]/68 mt-1.5">Transparent starting rates</p>
              </div>
            </div>
          </div>
        </section>

        {/* Current Offer Banner (Owner-editable via Google Sheet) */}
        {offer.active && (
          <div className="bg-[#171614] text-[#F5EFE3] border-b border-[#C9A45C]/30">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9A45C] shrink-0">
                  {offer.title}
                </span>
                <span className="text-[#F5EFE3]/85 text-xs sm:text-sm leading-relaxed">
                  {offer.subtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => openBooking()}
                className="self-start sm:self-center text-xs font-medium text-[#C9A45C] hover:text-[#F5EFE3] whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors"
              >
                Ask on WhatsApp →
              </button>
            </div>
          </div>
        )}

        {/* Home Highlights: Popular Services & Quick Sample Review */}
        <section className="bg-[#F5EFE3] pt-16 sm:pt-20 pb-8">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <ScrollReveal>
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-8">
                  <div className="flex items-baseline justify-between gap-4 mb-5">
                    <h2 className="font-display text-3xl sm:text-4xl text-[#0E0E0E]">
                      Popular Services
                    </h2>
                    <a
                      href="#services"
                      className="text-xs font-medium text-[#7D5E22] hover:text-[#0E0E0E] whitespace-nowrap shrink-0 transition-colors"
                    >
                      Full list ↓
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {popularServices.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => openBooking(svc.name)}
                        className="card-lift text-left bg-[#F5EFE3] border border-[#0E0E0E]/14 hover:border-[#C9A45C] p-5 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7D5E22]"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span className="w-10 h-10 bg-[#0E0E0E] text-[#C9A45C] flex items-center justify-center shrink-0">
                            <ServiceCategoryIcon icon={svc.icon} className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="font-display text-xl text-[#0E0E0E] leading-tight truncate">
                              {svc.name}
                            </p>
                            <p className="text-xs text-[#4A453B] mt-0.5">
                              {svc.category}
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs text-[#4A453B]">From</p>
                          <p className="font-medium text-base text-[#0E0E0E] tabular-nums">
                            {formatInr(svc.startingPrice)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Highlighted Sample Review */}
                <div className="lg:col-span-4 border border-[#0E0E0E]/14 bg-[#EDE4D3] p-6 flex flex-col justify-between gap-5 lg:mt-[52px]">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#7D5E22]">
                      Sample review
                    </p>
                    <p className="font-display text-xl text-[#0E0E0E] leading-snug">
                      “{SAMPLE_REVIEWS[0].quote}”
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#4A453B] border-t border-[#0E0E0E]/10 pt-3">
                    <span>{SAMPLE_REVIEWS[0].reviewerName}</span>
                    <a
                      href="#reviews"
                      className="font-medium text-[#0E0E0E] hover:text-[#7D5E22] transition-colors"
                    >
                      All reviews →
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <GoldDivider className="py-10 sm:py-12" />

        {/* ================================================================
            2. SERVICES & PRICES — Tabbed Menu (Men / Women / Unisex)
        ================================================================ */}
        <section
          id="services"
          className="bg-[#F5EFE3] text-[#0E0E0E] pt-4 pb-20 sm:pb-28 scroll-mt-14 md:scroll-mt-[68px]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="space-y-3">
                  <p className="text-xs tracking-[0.22em] uppercase text-[#7D5E22]">
                    Services &amp; Prices
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl text-[#0E0E0E] leading-[1.08] text-balance">
                    Starting Prices, No Guesswork
                  </h2>
                  <p className="text-sm text-[#4A453B] max-w-lg leading-relaxed">
                    All prices listed below are starting from. Final rates depend on hair length, product choice, and finish.
                  </p>
                </div>

                {/* Category Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter services by category"
                  className="flex items-center gap-1 border-b border-[#0E0E0E]/15 pb-1"
                >
                  {SERVICE_TABS.map((tab) => {
                    const active = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab)}
                        className={`min-h-[42px] px-4 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[5px] transition-colors focus-visible:outline-2 focus-visible:outline-[#7D5E22] ${
                          active
                            ? 'text-[#0E0E0E] border-[#C9A45C]'
                            : 'text-[#4A453B] border-transparent hover:text-[#0E0E0E]'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Scannable Price Ledger */}
              <div className="border-t border-b border-[#0E0E0E]/16 divide-y divide-[#0E0E0E]/12">
                {visibleServices.map((svc) => (
                  <div
                    key={svc.id}
                    className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#EDE4D3]/55 px-2 -mx-2 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-10 h-10 border border-[#C9A45C]/55 text-[#7D5E22] flex items-center justify-center shrink-0">
                        <ServiceCategoryIcon icon={svc.icon} className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl text-[#0E0E0E] leading-tight">
                          {svc.name}
                        </h3>
                        <p className="text-xs text-[#4A453B] mt-0.5">
                          {svc.category}
                          {svc.note ? ` · ${svc.note}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 pl-14 sm:pl-0">
                      <div className="sm:text-right">
                        <p className="text-[11px] uppercase tracking-[0.12em] text-[#4A453B]">
                          Starting from
                        </p>
                        <p className="font-display text-3xl text-[#0E0E0E] leading-none mt-1 tabular-nums">
                          {formatInr(svc.startingPrice)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openBooking(svc.name)}
                        className="min-h-[42px] px-5 border border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#F5EFE3] text-xs font-medium tracking-[0.12em] uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D5E22]"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs text-[#4A453B]">
                The complete service menu will be updated here soon. Need something not listed? Message us on WhatsApp to ask.
              </p>

              <OwnerSheetGuide />
            </ScrollReveal>
          </div>
        </section>

        {/* 3. Bridal */}
        <BridalSection onOpenBooking={openBooking} />

        {/* 4. Gallery */}
        <GallerySection />

        <GoldDivider className="bg-[#EDE4D3] py-2" />

        {/* 5. Team */}
        <TeamSection />

        {/* 6. Reviews */}
        <ReviewsSection />

        {/* 7. Visit Us */}
        <VisitUsSection onOpenBooking={openBooking} />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#0E0E0E] text-[#F5EFE3] border-t border-[#C9A45C]/25 py-12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-2xl tracking-[0.2em] text-[#F5EFE3]">
              URBAN CHAIR
            </p>
            <p className="text-xs text-[#F5EFE3]/65">
              Unisex salon · Owner: {SALON_CONFIG.owner} · {SALON_CONFIG.instagramHandle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F5EFE3]/75">
            <a href="#services" className="hover:text-[#C9A45C] transition-colors">Services</a>
            <a href="#bridal" className="hover:text-[#C9A45C] transition-colors">Bridal</a>
            <a href="#gallery" className="hover:text-[#C9A45C] transition-colors">Gallery</a>
            <a href="#team" className="hover:text-[#C9A45C] transition-colors">Team</a>
            <a href="#visit" className="hover:text-[#C9A45C] transition-colors">Visit Us</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-[#F5EFE3]/10 text-xs text-[#F5EFE3]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Urban Chair. All rights reserved.</p>
          <p>Open 10 am – 9 pm IST · Closed Tuesdays</p>
        </div>
      </footer>

      <MobileBottomBar onOpenBooking={openBooking} />

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        services={services}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
