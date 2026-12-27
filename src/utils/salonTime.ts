import { SALON_CONFIG } from '../config/salonConfig';

const IST_TIMEZONE = 'Asia/Kolkata';

export interface IstDateParts {
  dateStr: string; // YYYY-MM-DD
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  dayOfWeek: number; // 0 (Sun) - 6 (Sat)
  hour: number; // 0-23
  minute: number; // 0-59
  minutesSinceMidnight: number;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/**
 * Computes current date and clock time strictly in India Standard Time (Asia/Kolkata),
 * independent of the visitor's device timezone.
 */
export function getIstNow(): IstDateParts {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: IST_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(new Date());
  const pick = (type: string) => parts.find((p) => p.type === type)?.value ?? '';

  const year = Number(pick('year'));
  const month = Number(pick('month'));
  const day = Number(pick('day'));
  const rawHour = Number(pick('hour'));
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(pick('minute'));
  const weekday = pick('weekday');
  const dayOfWeek = WEEKDAY_MAP[weekday] ?? new Date().getDay();

  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');

  return {
    dateStr: `${year}-${mm}-${dd}`,
    year,
    month,
    day,
    dayOfWeek,
    hour,
    minute,
    minutesSinceMidnight: hour * 60 + minute,
  };
}

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

/**
 * Returns whether Urban Chair is currently open in India time (10 am - 9 pm, closed Tuesdays).
 */
export function getSalonOpenStatus(ist: IstDateParts = getIstNow()): OpenStatus {
  const openMins = SALON_CONFIG.openHour * 60;
  const closeMins = SALON_CONFIG.closeHour * 60;

  if (ist.dayOfWeek === SALON_CONFIG.closedDayOfWeek) {
    return {
      isOpen: false,
      label: 'Closed today',
      detail: 'Closed Tuesdays · Opens Wed 10 am',
    };
  }

  if (ist.minutesSinceMidnight >= openMins && ist.minutesSinceMidnight < closeMins) {
    return {
      isOpen: true,
      label: 'Open now',
      detail: 'Until 9:00 pm IST',
    };
  }

  if (ist.minutesSinceMidnight < openMins) {
    return {
      isOpen: false,
      label: 'Closed now',
      detail: 'Opens today at 10:00 am IST',
    };
  }

  // After 9 pm: check if tomorrow is Tuesday
  const nextDay = (ist.dayOfWeek + 1) % 7;
  const opensMsg = nextDay === SALON_CONFIG.closedDayOfWeek ? 'Opens Thu 10 am' : 'Opens tomorrow 10 am';
  return {
    isOpen: false,
    label: 'Closed now',
    detail: opensMsg,
  };
}

/**
 * Parses YYYY-MM-DD in local noon to avoid UTC/DST day shifts.
 */
export function getDayOfWeekFromDateStr(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return -1;
  return new Date(y, m - 1, d, 12, 0, 0).getDay();
}

export function isTuesdayDate(dateStr: string): boolean {
  return getDayOfWeekFromDateStr(dateStr) === SALON_CONFIG.closedDayOfWeek;
}

export function isPastDate(dateStr: string, ist: IstDateParts = getIstNow()): boolean {
  if (!dateStr) return false;
  return dateStr < ist.dateStr;
}

export interface TimeSlot {
  value: string; // "10:00"
  label: string; // "10:00 AM"
}

export function formatSlotLabel(hour: number, minute: number): string {
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  const displayMin = String(minute).padStart(2, '0');
  return `${displayHour}:${displayMin} ${period}`;
}

/**
 * Generates 30-minute slots from 10:00 am to 8:30 pm.
 * Returns [] if the chosen date is in the past or is a Tuesday.
 * When dateStr is today in IST, hides slots already in the past.
 */
export function getAvailableTimeSlots(
  dateStr: string,
  ist: IstDateParts = getIstNow()
): TimeSlot[] {
  if (!dateStr || isPastDate(dateStr, ist) || isTuesdayDate(dateStr)) {
    return [];
  }

  const slots: TimeSlot[] = [];
  const startMins = SALON_CONFIG.openHour * 60;
  const lastMins = SALON_CONFIG.lastBookingHour * 60 + SALON_CONFIG.lastBookingMinute;
  const isToday = dateStr === ist.dateStr;

  for (let mins = startMins; mins <= lastMins; mins += 30) {
    if (isToday && mins <= ist.minutesSinceMidnight) {
      continue;
    }
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const value = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    slots.push({ value, label: formatSlotLabel(h, m) });
  }

  return slots;
}

export function formatFriendlyDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(y, m - 1, d, 12, 0, 0));
}

export function formatInr(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount)}`;
}

/**
 * Builds the WhatsApp booking link (https://wa.me/91[PHONE NUMBER]?text=...).
 * Preserves the literal placeholder if the owner hasn't replaced it yet.
 */
export function buildWhatsAppBookingUrl(params: {
  name: string;
  service: string;
  dateStr: string;
  timeLabel: string;
}): string {
  const rawDigits = SALON_CONFIG.whatsappDigits10.replace(/\D/g, '');
  const phoneSegment = rawDigits.length >= 10
    ? `91${rawDigits.slice(-10)}`
    : '91[PHONE NUMBER]';

  const messageLines = [
    'Hello Urban Chair,',
    'I would like to request an appointment:',
    `Name: ${params.name.trim()}`,
    `Service: ${params.service}`,
    `Date: ${formatFriendlyDate(params.dateStr)}`,
    `Preferred Time: ${params.timeLabel}`,
    '',
    'Please confirm if this slot is available.',
  ];

  const encoded = encodeURIComponent(messageLines.join('\n'));
  return `https://wa.me/${phoneSegment}?text=${encoded}`;
}

export function buildGeneralWhatsAppUrl(customText?: string): string {
  const rawDigits = SALON_CONFIG.whatsappDigits10.replace(/\D/g, '');
  const phoneSegment = rawDigits.length >= 10
    ? `91${rawDigits.slice(-10)}`
    : '91[PHONE NUMBER]';

  const text = customText ?? 'Hello Urban Chair, I would like to enquire about a booking.';
  return `https://wa.me/${phoneSegment}?text=${encodeURIComponent(text)}`;
}

export function buildPhoneHref(): string {
  const rawDigits = SALON_CONFIG.phoneDisplay.replace(/\D/g, '');
  if (rawDigits.length >= 10) {
    return `tel:+91${rawDigits.slice(-10)}`;
  }
  return 'tel:+91[PHONE NUMBER]';
}

export function isPhonePlaceholder(): boolean {
  return SALON_CONFIG.phoneDisplay.includes('[') || SALON_CONFIG.phoneDisplay.replace(/\D/g, '').length < 10;
}

export function isAddressPlaceholder(): boolean {
  return SALON_CONFIG.address.includes('[');
}
