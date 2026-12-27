/**
 * ============================================================================
 * URBAN CHAIR — OWNER CONFIGURATION BLOCK
 * ============================================================================
 * Replace the placeholder values below with your real details before launch.
 * All prices and the offer banner can be edited anytime via a published
 * Google Sheet CSV link — if the sheet fails to load, the fallback list
 * below is shown automatically.
 */

export const SALON_CONFIG = {
  /** Paste your published Google Sheet CSV URL here (leave blank to use fallback prices). */
  googleSheetCsvUrl: '',

  /** Brand & owner details */
  name: 'Urban Chair',
  tagline: 'A Unisex Salon',
  owner: 'Neha Sharma',
  yearsOpen: 4,
  staffCount: 6,

  /** Replace with your real phone number (digits only for WhatsApp, e.g. "9876543210") */
  phoneDisplay: '[PHONE NUMBER]',
  whatsappDigits10: '[PHONE NUMBER]',

  /** Replace with your real shop address */
  address: '[SHOP ADDRESS]',

  /** Optional: paste your Google Maps embed src URL here to show an interactive map */
  mapEmbedUrl: '',

  /** Social links */
  instagramHandle: '@urbanchair.salon',
  instagramUrl: 'https://instagram.com/urbanchair.salon',

  /** Opening hours in India Standard Time (Asia/Kolkata) */
  openHour: 10, // 10:00 AM
  closeHour: 21, // 9:00 PM
  lastBookingHour: 20, // 8:30 PM
  lastBookingMinute: 30,
  closedDayOfWeek: 2, // 0 = Sun, 1 = Mon, 2 = Tue

  /** Atmospheric editorial images generated for hero & bridal still life */
  images: {
    hero: '/src/assets/images/hero_salon_interior_1798380251974.jpg',
    bridalStill: '/src/assets/images/bridal_atelier_still_1798380252170.jpg',
  },
} as const;

export type ServiceCategory = 'Men' | 'Women' | 'Unisex';
export type ServiceIconKey = 'scissors' | 'comb' | 'razor' | 'mirror' | 'brush';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  startingPrice: number;
  popular?: boolean;
  icon: ServiceIconKey;
  note?: string;
}

export interface OfferBanner {
  title: string;
  subtitle: string;
  active: boolean;
}

/**
 * Fallback services — strictly the 6 services supplied by Urban Chair.
 * Used automatically whenever the Google Sheet CSV link is empty or unreachable.
 */
export const FALLBACK_SERVICES: SalonService[] = [
  {
    id: 'haircut-men',
    name: 'Haircut, men',
    category: 'Men',
    startingPrice: 250,
    popular: true,
    icon: 'razor',
  },
  {
    id: 'haircut-women',
    name: 'Haircut, women',
    category: 'Women',
    startingPrice: 500,
    popular: true,
    icon: 'scissors',
  },
  {
    id: 'hair-colour',
    name: 'Hair colour',
    category: 'Unisex',
    startingPrice: 1200,
    popular: true,
    icon: 'brush',
  },
  {
    id: 'hair-spa',
    name: 'Hair spa',
    category: 'Unisex',
    startingPrice: 800,
    popular: true,
    icon: 'comb',
  },
  {
    id: 'facial',
    name: 'Facial',
    category: 'Unisex',
    startingPrice: 900,
    icon: 'mirror',
  },
  {
    id: 'bridal-makeup',
    name: 'Bridal makeup',
    category: 'Women',
    startingPrice: 12000,
    popular: true,
    icon: 'mirror',
  },
];

/**
 * Fallback offer banner — shown until updated from the Google Sheet.
 */
export const FALLBACK_OFFER: OfferBanner = {
  title: 'Current Offer',
  subtitle: 'Seasonal offer details are updated here directly from our Google Sheet. Message us on WhatsApp to ask about ongoing bookings.',
  active: true,
};

export interface BridalPackageCard {
  id: string;
  label: string;
  title: string;
  status: string;
  summary: string;
}

export const BRIDAL_PACKAGES: BridalPackageCard[] = [
  {
    id: 'bridal-signature',
    label: 'Package 01',
    title: 'Bridal Makeup',
    status: 'Details coming soon',
    summary: 'Starting from ₹12,000. Share your wedding date on WhatsApp for consultation and availability.',
  },
  {
    id: 'bridal-pre',
    label: 'Package 02',
    title: 'Pre-Bridal Grooming',
    status: 'Details coming soon',
    summary: 'Full schedule and pricing will be added here soon. Send an enquiry to discuss your timeline.',
  },
  {
    id: 'bridal-family',
    label: 'Package 03',
    title: 'Party & Family Makeup',
    status: 'Details coming soon',
    summary: 'Group slot details and pricing will be added here soon. Ask us on WhatsApp for date availability.',
  },
];

export type GalleryCategory = 'All' | 'Men' | 'Women' | 'Colour' | 'Bridal';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  beforeFileLabel: string;
  afterFileLabel: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-men-cut',
    title: 'Men’s Haircut & Finish',
    category: 'Men',
    beforeFileLabel: 'gallery-men-before.jpg',
    afterFileLabel: 'gallery-men-after.jpg',
    caption: 'Placeholder slot — add your real before-and-after client photos here.',
  },
  {
    id: 'gallery-women-cut',
    title: 'Women’s Haircut & Styling',
    category: 'Women',
    beforeFileLabel: 'gallery-women-before.jpg',
    afterFileLabel: 'gallery-women-after.jpg',
    caption: 'Placeholder slot — add your real before-and-after client photos here.',
  },
  {
    id: 'gallery-colour',
    title: 'Hair Colour Transformation',
    category: 'Colour',
    beforeFileLabel: 'gallery-colour-before.jpg',
    afterFileLabel: 'gallery-colour-after.jpg',
    caption: 'Placeholder slot — add your real before-and-after colour photos here.',
  },
  {
    id: 'gallery-bridal',
    title: 'Bridal Look Preview',
    category: 'Bridal',
    beforeFileLabel: 'gallery-bridal-before.jpg',
    afterFileLabel: 'gallery-bridal-after.jpg',
    caption: 'Placeholder slot — add your real bridal transformation photos here.',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photoLabel: string;
  isPlaceholder: boolean;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Neha Sharma',
    role: 'Owner',
    photoLabel: 'team-neha-sharma.jpg',
    isPlaceholder: false,
  },
  {
    id: 'team-2',
    name: '[Team Member 2 Name]',
    role: 'Role placeholder',
    photoLabel: 'team-member-2.jpg',
    isPlaceholder: true,
  },
  {
    id: 'team-3',
    name: '[Team Member 3 Name]',
    role: 'Role placeholder',
    photoLabel: 'team-member-3.jpg',
    isPlaceholder: true,
  },
  {
    id: 'team-4',
    name: '[Team Member 4 Name]',
    role: 'Role placeholder',
    photoLabel: 'team-member-4.jpg',
    isPlaceholder: true,
  },
  {
    id: 'team-5',
    name: '[Team Member 5 Name]',
    role: 'Role placeholder',
    photoLabel: 'team-member-5.jpg',
    isPlaceholder: true,
  },
  {
    id: 'team-6',
    name: '[Team Member 6 Name]',
    role: 'Role placeholder',
    photoLabel: 'team-member-6.jpg',
    isPlaceholder: true,
  },
];

export interface ReviewItem {
  id: string;
  reviewerName: string;
  serviceLabel: string;
  quote: string;
  isSample: true;
}

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'review-1',
    reviewerName: 'Sample Client A',
    serviceLabel: 'Haircut, women',
    quote: 'Clean space, calm team, and the prices matched what I saw online before I walked in.',
    isSample: true,
  },
  {
    id: 'review-2',
    reviewerName: 'Sample Client B',
    serviceLabel: 'Haircut, men',
    quote: 'Easy to pick a time on WhatsApp without calling back and forth. Quick confirmation and polite staff.',
    isSample: true,
  },
  {
    id: 'review-3',
    reviewerName: 'Sample Client C',
    serviceLabel: 'Hair spa & colour',
    quote: 'Placeholder text — replace this card with a genuine Google or Instagram review from a Urban Chair guest.',
    isSample: true,
  },
];
