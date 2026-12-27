import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Calendar, Check, Clock, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import type { SalonService } from '../config/salonConfig';
import {
  buildWhatsAppBookingUrl,
  formatFriendlyDate,
  formatInr,
  getAvailableTimeSlots,
  getIstNow,
  isPastDate,
  isPhonePlaceholder,
  isTuesdayDate,
} from '../utils/salonTime';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  services: SalonService[];
  onClose: () => void;
}

interface FieldErrors {
  name?: string;
  service?: string;
  date?: string;
  time?: string;
}

export function BookingModal({
  isOpen,
  initialService = '',
  services,
  onClose,
}: BookingModalProps) {
  const istNow = useMemo(() => getIstNow(), [isOpen]);

  // Suggest a sensible initial date (skip today if closed or Tuesday)
  const defaultDate = useMemo(() => {
    const todaySlots = getAvailableTimeSlots(istNow.dateStr, istNow);
    if (todaySlots.length > 0) return istNow.dateStr;

    const [y, m, d] = istNow.dateStr.split('-').map(Number);
    for (let offset = 1; offset <= 3; offset++) {
      const candidate = new Date(y, m - 1, d + offset, 12, 0, 0);
      const yyyy = candidate.getFullYear();
      const mm = String(candidate.getMonth() + 1).padStart(2, '0');
      const dd = String(candidate.getDate()).padStart(2, '0');
      const str = `${yyyy}-${mm}-${dd}`;
      if (!isTuesdayDate(str)) return str;
    }
    return istNow.dateStr;
  }, [istNow]);

  const [name, setName] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    service: string;
    dateStr: string;
    timeLabel: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedUrl(null);
    setSubmittedSummary(null);
    setErrors({});
    setCopied(false);
    setService(initialService || services[0]?.name || 'Haircut, men');
    setDate(defaultDate);
    setTime('');
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen, initialService, services, defaultDate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const availableSlots = useMemo(
    () => getAvailableTimeSlots(date, istNow),
    [date, istNow]
  );

  // Reset selected time if the chosen slot disappears after changing date
  useEffect(() => {
    if (time && !availableSlots.some((s) => s.value === time)) {
      setTime('');
    }
  }, [availableSlots, time]);

  if (!isOpen) return null;

  const dateIsTuesday = Boolean(date && isTuesdayDate(date));
  const dateIsPast = Boolean(date && isPastDate(date, istNow));
  const isTodayNoSlots =
    Boolean(date) && !dateIsTuesday && !dateIsPast && date === istNow.dateStr && availableSlots.length === 0;

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    setTime('');
    if (!nextDate) {
      setErrors((prev) => ({ ...prev, date: 'Please choose a preferred date.' }));
    } else if (isPastDate(nextDate, istNow)) {
      setErrors((prev) => ({ ...prev, date: 'Please pick today or a future date.' }));
    } else if (isTuesdayDate(nextDate)) {
      setErrors((prev) => ({
        ...prev,
        date: 'We are closed on Tuesdays. Please choose another day.',
      }));
    } else {
      setErrors((prev) => ({ ...prev, date: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name so we can reserve your slot.';
    }
    if (!service.trim()) {
      nextErrors.service = 'Please select the service you need.';
    }
    if (!date) {
      nextErrors.date = 'Please choose your preferred date.';
    } else if (isPastDate(date, istNow)) {
      nextErrors.date = 'Past dates cannot be booked. Please pick today or a later date.';
    } else if (isTuesdayDate(date)) {
      nextErrors.date = 'We are closed on Tuesdays. Please pick any day from Wednesday to Monday.';
    }
    const chosenSlot = availableSlots.find((s) => s.value === time);
    if (!chosenSlot) {
      nextErrors.time =
        dateIsTuesday || dateIsPast
          ? 'Select an open day first to see available times.'
          : isTodayNoSlots
            ? 'No remaining slots today. Please select another date.'
            : 'Please pick a preferred time slot.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !chosenSlot) return;

    const url = buildWhatsAppBookingUrl({
      name: name.trim(),
      service,
      dateStr: date,
      timeLabel: chosenSlot.label,
    });

    setSubmittedSummary({
      name: name.trim(),
      service,
      dateStr: date,
      timeLabel: chosenSlot.label,
    });
    setSubmittedUrl(url);
  };

  const handleCopyMessage = async () => {
    if (!submittedSummary) return;
    const text = [
      'Hello Urban Chair,',
      'I would like to request an appointment:',
      `Name: ${submittedSummary.name}`,
      `Service: ${submittedSummary.service}`,
      `Date: ${formatFriendlyDate(submittedSummary.dateStr)}`,
      `Preferred Time: ${submittedSummary.timeLabel}`,
      '',
      'Please confirm if this slot is available.',
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const phoneMissing = isPhonePlaceholder();

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0E0E0E]/75 backdrop-blur-sm p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#F5EFE3] text-[#0E0E0E] border border-[#C9A45C]/45 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0E0E0E] text-[#F5EFE3] px-6 py-5 flex items-start justify-between gap-4 border-b border-[#C9A45C]/35">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C]">
              WhatsApp Booking
            </p>
            <h2
              id="booking-modal-title"
              className="font-display text-3xl leading-tight mt-1"
            >
              Book Appointment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="w-11 h-11 -mr-2 -mt-1 flex items-center justify-center text-[#F5EFE3]/80 hover:text-[#C9A45C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {submittedUrl && submittedSummary ? (
            <div className="space-y-5">
              <div className="border border-[#C9A45C]/60 bg-[#EDE4D3] p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#0E0E0E]">
                  <Check className="w-5 h-5 text-[#7D5E22] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-medium">
                    Request ready for WhatsApp
                  </h3>
                </div>
                <dl className="grid grid-cols-[110px_1fr] gap-y-2 text-sm pt-2 border-t border-[#0E0E0E]/12">
                  <dt className="text-[#4A453B]">Name</dt>
                  <dd className="font-medium text-[#0E0E0E]">{submittedSummary.name}</dd>
                  <dt className="text-[#4A453B]">Service</dt>
                  <dd className="font-medium text-[#0E0E0E]">{submittedSummary.service}</dd>
                  <dt className="text-[#4A453B]">Date</dt>
                  <dd className="font-medium text-[#0E0E0E] tabular-nums">
                    {formatFriendlyDate(submittedSummary.dateStr)}
                  </dd>
                  <dt className="text-[#4A453B]">Time</dt>
                  <dd className="font-medium text-[#0E0E0E] tabular-nums">
                    {submittedSummary.timeLabel} IST
                  </dd>
                </dl>
              </div>

              <p className="text-sm text-[#4A453B] leading-relaxed">
                Your slot is confirmed once we reply on WhatsApp.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-sweep w-full min-h-[48px] bg-[#0E0E0E] text-[#F5EFE3] border border-[#0E0E0E] hover:border-[#C9A45C] px-6 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>Open WhatsApp &amp; Send</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="min-h-[44px] border border-[#0E0E0E]/25 text-[#0E0E0E] hover:border-[#0E0E0E] text-sm font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied' : 'Copy text'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="min-h-[44px] border border-[#0E0E0E]/25 text-[#0E0E0E] hover:border-[#0E0E0E] text-sm font-medium cursor-pointer transition-colors"
                  >
                    Edit details
                  </button>
                </div>
              </div>

              {phoneMissing && (
                <p className="text-xs text-[#4A453B] border-t border-[#0E0E0E]/12 pt-3">
                  Setup note: Replace <code className="font-mono">[PHONE NUMBER]</code> in{' '}
                  <code className="font-mono">src/config/salonConfig.ts</code> so this button opens your live WhatsApp number.
                </p>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-medium text-[#0E0E0E] mb-1.5"
                >
                  Your name
                </label>
                <input
                  ref={nameInputRef}
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name && e.target.value.trim().length >= 2) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  className={`w-full min-h-[46px] px-3.5 bg-white/80 text-[#0E0E0E] text-sm border outline-none transition-colors focus-visible:border-[#0E0E0E] ${
                    errors.name ? 'border-[#8C2D2D]' : 'border-[#0E0E0E]/25'
                  }`}
                />
                {errors.name && (
                  <p id="booking-name-error" role="alert" className="mt-1.5 text-xs text-[#8C2D2D]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Service */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-medium text-[#0E0E0E] mb-1.5"
                >
                  Service
                </label>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  aria-invalid={Boolean(errors.service)}
                  className={`w-full min-h-[46px] px-3.5 bg-white/80 text-[#0E0E0E] text-sm border outline-none transition-colors focus-visible:border-[#0E0E0E] ${
                    errors.service ? 'border-[#8C2D2D]' : 'border-[#0E0E0E]/25'
                  }`}
                >
                  {services.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} — from {formatInr(item.startingPrice)}
                    </option>
                  ))}
                  <option value="Bridal makeup enquiry">Bridal makeup enquiry</option>
                  <option value="Pre-Bridal Grooming enquiry">Pre-Bridal Grooming enquiry</option>
                  <option value="Party & Family Makeup enquiry">Party &amp; Family Makeup enquiry</option>
                </select>
                {errors.service && (
                  <p role="alert" className="mt-1.5 text-xs text-[#8C2D2D]">
                    {errors.service}
                  </p>
                )}
              </div>

              {/* Date */}
              <div>
                <label
                  htmlFor="booking-date"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#0E0E0E] mb-1.5"
                >
                  <Calendar className="w-4 h-4 text-[#7D5E22]" aria-hidden="true" />
                  <span>Preferred date</span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={istNow.dateStr}
                  value={date}
                  onChange={(e) => handleDateChange(e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby="booking-date-hint"
                  className={`w-full min-h-[46px] px-3.5 bg-white/80 text-[#0E0E0E] text-sm tabular-nums border outline-none transition-colors focus-visible:border-[#0E0E0E] ${
                    errors.date || dateIsTuesday ? 'border-[#8C2D2D]' : 'border-[#0E0E0E]/25'
                  }`}
                />
                {errors.date ? (
                  <p id="booking-date-hint" role="alert" className="mt-1.5 text-xs text-[#8C2D2D]">
                    {errors.date}
                  </p>
                ) : (
                  <p id="booking-date-hint" className="mt-1.5 text-xs text-[#4A453B]">
                    Open Wed–Mon, 10:00 am – 9:00 pm IST · Closed Tuesdays
                  </p>
                )}
              </div>

              {/* Time */}
              <div>
                <label
                  htmlFor="booking-time"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#0E0E0E] mb-1.5"
                >
                  <Clock className="w-4 h-4 text-[#7D5E22]" aria-hidden="true" />
                  <span>Preferred time (India time)</span>
                </label>
                <select
                  id="booking-time"
                  value={time}
                  disabled={availableSlots.length === 0}
                  onChange={(e) => {
                    setTime(e.target.value);
                    setErrors((prev) => ({ ...prev, time: undefined }));
                  }}
                  aria-invalid={Boolean(errors.time)}
                  className={`w-full min-h-[46px] px-3.5 bg-white/80 text-[#0E0E0E] text-sm tabular-nums border outline-none transition-colors focus-visible:border-[#0E0E0E] disabled:bg-[#EDE4D3] disabled:text-[#4A453B] ${
                    errors.time ? 'border-[#8C2D2D]' : 'border-[#0E0E0E]/25'
                  }`}
                >
                  <option value="">
                    {availableSlots.length === 0
                      ? dateIsTuesday
                        ? 'Closed on Tuesdays'
                        : isTodayNoSlots
                          ? 'No slots left today — pick another day'
                          : 'Select an open date first'
                      : 'Choose a time slot (10:00 AM – 8:30 PM)'}
                  </option>
                  {availableSlots.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </select>
                {errors.time && (
                  <p role="alert" className="mt-1.5 text-xs text-[#8C2D2D]">
                    {errors.time}
                  </p>
                )}
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="btn-gold-sweep w-full min-h-[48px] bg-[#0E0E0E] text-[#F5EFE3] border border-[#0E0E0E] hover:border-[#C9A45C] px-6 py-3 text-sm font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>Prepare WhatsApp Booking</span>
                </button>
                <p className="text-center text-xs text-[#4A453B]">
                  Your slot is confirmed once we reply on WhatsApp.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
