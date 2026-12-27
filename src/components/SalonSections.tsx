import { useState } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import {
  BRIDAL_PACKAGES,
  GALLERY_ITEMS,
  SALON_CONFIG,
  SAMPLE_REVIEWS,
  TEAM_MEMBERS,
  type GalleryCategory,
} from '../config/salonConfig';
import {
  buildGeneralWhatsAppUrl,
  buildPhoneHref,
  getSalonOpenStatus,
  isAddressPlaceholder,
} from '../utils/salonTime';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { ScrollReveal } from './RevealPrimitives';

interface BookingTriggerProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function BridalSection({ onOpenBooking }: BookingTriggerProps) {
  return (
    <section id="bridal" className="bg-[#0E0E0E] text-[#F5EFE3] py-20 sm:py-28 scroll-mt-14 md:scroll-mt-[68px]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Still Life Image */}
            <div className="lg:col-span-5 relative overflow-hidden border border-[#C9A45C]/30 bg-[#171614] min-h-[280px]">
              <img
                src={SALON_CONFIG.images.bridalStill}
                alt="Wooden hairbrush, brass comb, and ivory silk ribbon arranged on travertine stone"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center aspect-[4/3] lg:aspect-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/65 via-transparent to-transparent pointer-events-none" />
              <p className="absolute bottom-4 left-4 right-4 text-xs tracking-[0.12em] uppercase text-[#F5EFE3]/90">
                Bridal makeup · Starting from ₹12,000
              </p>
            </div>

            {/* Bridal Header & Package Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C]">
                  Bridal
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-[#F5EFE3] leading-[1.08] text-balance">
                  Calm, unhurried bridal preparation.
                </h2>
                <p className="text-sm sm:text-base text-[#F5EFE3]/78 max-w-xl leading-relaxed">
                  Full bridal package breakdowns will be published here soon. Until then, send your event date on WhatsApp to check availability and starting details.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {BRIDAL_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="card-lift border border-[#C9A45C]/30 bg-[#171614] p-5 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-2">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#C9A45C]">
                        {pkg.label}
                      </p>
                      <h3 className="font-display text-2xl text-[#F5EFE3] leading-snug">
                        {pkg.title}
                      </h3>
                      <p className="text-xs font-medium text-[#F5EFE3]/90 border-b border-[#C9A45C]/25 pb-2">
                        {pkg.status}
                      </p>
                      <p className="text-xs text-[#F5EFE3]/72 leading-relaxed pt-1">
                        {pkg.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(`${pkg.title} enquiry`)}
                      className="text-left text-xs font-medium tracking-[0.1em] uppercase text-[#C9A45C] hover:text-[#F5EFE3] transition-colors py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
                    >
                      Enquire →
                    </button>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenBooking('Bridal makeup enquiry')}
                  className="btn-gold-sweep min-h-[48px] px-7 bg-[#C9A45C] text-[#0E0E0E] text-xs font-medium tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#d6b46e] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5EFE3]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Bridal Enquiry</span>
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

const GALLERY_FILTERS: GalleryCategory[] = ['All', 'Men', 'Women', 'Colour', 'Bridal'];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="bg-[#F5EFE3] text-[#0E0E0E] py-20 sm:py-28 scroll-mt-14 md:scroll-mt-[68px]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <p className="text-xs tracking-[0.22em] uppercase text-[#7D5E22]">
                Gallery
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#0E0E0E] leading-[1.08] text-balance">
                Before &amp; After Transformations
              </h2>
              <p className="text-sm text-[#4A453B] max-w-lg leading-relaxed">
                Drag any gold handle left or right to compare. Labelled placeholders are shown until your real client photos are added.
              </p>
            </div>

            {/* Interactive filter tabs */}
            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="flex flex-wrap items-center gap-1 border-b border-[#0E0E0E]/15 pb-1"
            >
              {GALLERY_FILTERS.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(cat)}
                    className={`min-h-[40px] px-3.5 text-xs font-medium tracking-[0.1em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 -mb-[5px] focus-visible:outline-2 focus-visible:outline-[#7D5E22] ${
                      active
                        ? 'text-[#0E0E0E] border-[#C9A45C]'
                        : 'text-[#4A453B] border-transparent hover:text-[#0E0E0E]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {filteredItems.map((item) => (
              <BeforeAfterSlider key={item.id} item={item} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section id="team" className="bg-[#EDE4D3] text-[#0E0E0E] py-20 sm:py-28 scroll-mt-14 md:scroll-mt-[68px]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-3">
              <p className="text-xs tracking-[0.22em] uppercase text-[#7D5E22]">
                Our Team
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#0E0E0E] leading-[1.08] text-balance">
                Six Specialists Under One Roof
              </h2>
            </div>
            <p className="text-sm text-[#4A453B] max-w-md leading-relaxed">
              Led by owner {SALON_CONFIG.owner}. Staff portraits and remaining names are placeholders ready to be updated.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="card-lift bg-[#F5EFE3] border border-[#0E0E0E]/12 overflow-hidden flex flex-col"
              >
                {/* Labelled Portrait Placeholder */}
                <div className="relative aspect-[4/3] bg-[#171614] text-[#F5EFE3] flex flex-col items-center justify-center p-6 text-center">
                  <div className="absolute inset-3.5 border border-[#C9A45C]/30 pointer-events-none" />
                  <User className="w-8 h-8 text-[#C9A45C]/80 mb-3" strokeWidth={1.2} aria-hidden="true" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
                    Photo Placeholder
                  </span>
                  <span className="mt-1.5 text-xs font-mono text-[#F5EFE3]/65">
                    {member.photoLabel}
                  </span>
                </div>

                {/* Member Details */}
                <div className="p-5 flex flex-col gap-1">
                  <h3 className="font-display text-2xl font-medium text-[#0E0E0E]">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#4A453B]">
                    {member.role}
                    {member.isPlaceholder ? ' · Update in salonConfig.ts' : ''}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-[#F5EFE3] text-[#0E0E0E] py-20 sm:py-28 scroll-mt-14 md:scroll-mt-[68px]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="space-y-3 mb-12 max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#7D5E22]">
              Reviews
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#0E0E0E] leading-[1.08] text-balance">
              Kind Words &amp; Feedback
            </h2>
            <p className="text-sm text-[#4A453B] leading-relaxed">
              The cards below are clearly marked sample reviews. Replace them with verified Google or Instagram reviews before launch.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SAMPLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="card-lift bg-[#F5EFE3] border border-[#0E0E0E]/15 p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#7D5E22]">
                    Sample review
                  </p>
                  <p className="font-display text-xl sm:text-[22px] text-[#0E0E0E] leading-snug">
                    “{review.quote}”
                  </p>
                </div>
                <div className="border-t border-[#0E0E0E]/10 pt-3.5 text-xs text-[#4A453B]">
                  <span className="font-medium text-[#0E0E0E]">{review.reviewerName}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{review.serviceLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function VisitUsSection({ onOpenBooking }: BookingTriggerProps) {
  const status = getSalonOpenStatus();
  const hasMapEmbed = Boolean(SALON_CONFIG.mapEmbedUrl.trim());
  const addressIsPlaceholder = isAddressPlaceholder();

  const mapSearchUrl = addressIsPlaceholder
    ? 'https://www.google.com/maps'
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SALON_CONFIG.address)}`;

  return (
    <section id="visit" className="bg-[#0E0E0E] text-[#F5EFE3] py-20 sm:py-28 scroll-mt-14 md:scroll-mt-[68px]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Details Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.22em] uppercase text-[#C9A45C]">
                  Visit Us
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-[#F5EFE3] leading-[1.08]">
                  Find Urban Chair
                </h2>

                {/* Open now / Closed badge in India Time */}
                <div className="inline-flex items-center gap-2.5 pt-2">
                  <Clock className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#F5EFE3] border border-[#C9A45C]/50 px-3 py-1">
                    {status.label}
                  </span>
                  <span className="text-xs text-[#F5EFE3]/70">
                    {status.detail}
                  </span>
                </div>
              </div>

              <div className="divide-y divide-[#F5EFE3]/12 border-t border-b border-[#F5EFE3]/12 text-sm">
                <div className="py-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#C9A45C] mb-1">
                      Address
                    </p>
                    <p className="text-[#F5EFE3]/90">{SALON_CONFIG.address}</p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#C9A45C] mb-1">
                      Hours (India Time)
                    </p>
                    <p className="text-[#F5EFE3]/90 tabular-nums">
                      Wed – Mon: 10:00 am – 9:00 pm
                    </p>
                    <p className="text-xs text-[#F5EFE3]/65 mt-0.5">
                      Closed Tuesdays
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#C9A45C] mb-1">
                      Call &amp; WhatsApp
                    </p>
                    <a
                      href={buildPhoneHref()}
                      className="text-[#F5EFE3]/90 hover:text-[#C9A45C] transition-colors tabular-nums"
                    >
                      {SALON_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <Instagram className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#C9A45C] mb-1">
                      Instagram
                    </p>
                    <a
                      href={SALON_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F5EFE3]/90 hover:text-[#C9A45C] transition-colors"
                    >
                      {SALON_CONFIG.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="btn-gold-sweep min-h-[46px] px-6 bg-[#C9A45C] text-[#0E0E0E] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#d6b46e] transition-colors cursor-pointer"
                >
                  Book Appointment
                </button>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-5 border border-[#C9A45C]/45 text-[#F5EFE3] hover:border-[#C9A45C] text-xs font-medium tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={buildPhoneHref()}
                  className="min-h-[46px] px-5 border border-[#F5EFE3]/25 text-[#F5EFE3] hover:border-[#C9A45C] text-xs font-medium tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>Call</span>
                </a>
              </div>
            </div>

            {/* Map Column */}
            <div className="lg:col-span-7 border border-[#C9A45C]/30 bg-[#171614] min-h-[300px] lg:min-h-[420px] flex flex-col overflow-hidden">
              {hasMapEmbed ? (
                <iframe
                  title="Urban Chair location on Google Maps"
                  src={SALON_CONFIG.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full flex-1 border-0"
                />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center relative">
                  <div className="absolute inset-5 border border-[#C9A45C]/25 pointer-events-none" />
                  <MapPin className="w-9 h-9 text-[#C9A45C] mb-4" strokeWidth={1.25} aria-hidden="true" />
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C]">
                    Map Placeholder
                  </p>
                  <h3 className="font-display text-3xl text-[#F5EFE3] mt-2">
                    {SALON_CONFIG.address}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5EFE3]/70 max-w-sm mt-3 leading-relaxed">
                    Add your Google Maps embed link to <code className="font-mono text-[#F5EFE3]">mapEmbedUrl</code> in{' '}
                    <code className="font-mono text-[#F5EFE3]">src/config/salonConfig.ts</code> to display the interactive map here.
                  </p>
                  <a
                    href={mapSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 min-h-[44px] px-5 border border-[#C9A45C]/60 text-[#F5EFE3] hover:bg-[#C9A45C] hover:text-[#0E0E0E] text-xs font-medium tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
