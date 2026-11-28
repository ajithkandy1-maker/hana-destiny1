import { useState, type FormEvent } from 'react';
import {
  Clock,
  MessageCircle,
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  CheckCircle2,
  X,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import { PREFERRED_REGION_OPTIONS, JOURNEYS } from '../data/travelData';

export interface SubmittedInquiry {
  referenceId: string;
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  arrivalDate: string;
  departureDate: string;
  guests: string;
  selectedRegions: string[];
  selectedJourneyTitle: string | null;
  specialWishes: string;
  submittedAt: string;
}

interface InquirySectionProps {
  selectedRegions: string[];
  onToggleRegion: (region: string) => void;
  selectedJourneyId: string | null;
  onClearSelectedJourney: () => void;
  specialWishesDraft: string;
  onSpecialWishesChange: (value: string) => void;
  onOpenConciergeDrawer: () => void;
}

export function InquirySection({
  selectedRegions,
  onToggleRegion,
  selectedJourneyId,
  onClearSelectedJourney,
  specialWishesDraft,
  onSpecialWishesChange,
  onOpenConciergeDrawer,
}: InquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [country, setCountry] = useState('');
  const [arrivalDate, setArrivalDate] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [guests, setGuests] = useState('2 Adults (Couples)');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedInquiry | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const selectedJourney = selectedJourneyId
    ? JOURNEYS.find((j) => j.id === selectedJourneyId) ?? null
    : null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim() || fullName.trim().length < 2) {
      setFormError('Please enter your full name so our travel designer can address your proposal.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFormError('Please provide a valid email address for your bespoke itinerary delivery.');
      return;
    }

    if (arrivalDate && departureDate && departureDate < arrivalDate) {
      setFormError('Your departure date cannot be earlier than your arrival date.');
      return;
    }

    const referenceCode = `TC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRecord({
      referenceId: referenceCode,
      fullName: fullName.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      country: country.trim(),
      arrivalDate,
      departureDate,
      guests,
      selectedRegions: [...selectedRegions],
      selectedJourneyTitle: selectedJourney ? selectedJourney.title : null,
      specialWishes: specialWishesDraft.trim(),
      submittedAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const handleCopyBrief = async () => {
    if (!submittedRecord) return;
    const summaryText = [
      `Travel Ceylon Atelier Brief (${submittedRecord.referenceId})`,
      `Guest: ${submittedRecord.fullName} (${submittedRecord.guests})`,
      `Email: ${submittedRecord.email}`,
      submittedRecord.selectedJourneyTitle ? `Journey Interest: ${submittedRecord.selectedJourneyTitle}` : null,
      submittedRecord.selectedRegions.length > 0
        ? `Preferred Regions: ${submittedRecord.selectedRegions.join(', ')}`
        : null,
      submittedRecord.arrivalDate
        ? `Dates: ${submittedRecord.arrivalDate}${submittedRecord.departureDate ? ` to ${submittedRecord.departureDate}` : ''}`
        : null,
      submittedRecord.specialWishes ? `Preferences: ${submittedRecord.specialWishes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // Clipboard fallback not strictly needed if blocked in sandbox
    }
  };

  const handleResetInquiry = () => {
    setSubmittedRecord(null);
    setFullName('');
    setEmail('');
    setWhatsapp('');
    setCountry('');
    setArrivalDate('');
    setDepartureDate('');
    setGuests('2 Adults (Couples)');
    onSpecialWishesChange('');
    setFormError(null);
  };

  return (
    <section id="plan-trip" className="w-full bg-surface-container py-24">
      <div id="contact" className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Inquiry Form / Confirmation Receipt */}
          <div className="lg:col-span-8 bg-surface p-8 sm:p-12 rounded-3xl shadow-md">
            {submittedRecord ? (
              <div className="space-y-8 py-4" role="status" aria-live="polite">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-primary">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary block mb-1">
                      Inquiry Received · {submittedRecord.referenceId}
                    </span>
                    <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-primary font-normal">
                      Thank you, {submittedRecord.fullName}.
                    </h2>
                    <p className="text-[15px] leading-[24px] text-on-surface-variant font-light mt-2">
                      Your dedicated Colombo travel designer has received your brief and will craft a tailored
                      day-by-day Sri Lanka proposal to <strong className="font-medium text-primary">{submittedRecord.email}</strong> within
                      24 hours.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-surface-container-low p-6 space-y-4 border border-surface-container-highest">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.15em] text-on-surface-variant font-bold block">
                        Party Size
                      </span>
                      <span className="text-primary font-medium">{submittedRecord.guests}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.15em] text-on-surface-variant font-bold block">
                        Travel Window
                      </span>
                      <span className="text-primary font-medium tabular-nums">
                        {submittedRecord.arrivalDate
                          ? `${submittedRecord.arrivalDate}${submittedRecord.departureDate ? ` → ${submittedRecord.departureDate}` : ''}`
                          : 'Flexible Dates'}
                      </span>
                    </div>
                    {submittedRecord.selectedJourneyTitle && (
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.15em] text-on-surface-variant font-bold block">
                          Selected Signature Journey
                        </span>
                        <span className="text-primary font-medium">{submittedRecord.selectedJourneyTitle}</span>
                      </div>
                    )}
                    {submittedRecord.selectedRegions.length > 0 && (
                      <div className="sm:col-span-2">
                        <span className="text-[10px] uppercase tracking-[0.15em] text-on-surface-variant font-bold block mb-1">
                          Preferred Provinces &amp; Stops
                        </span>
                        <span className="text-primary font-medium">
                          {submittedRecord.selectedRegions.join(' · ')}
                        </span>
                      </div>
                    )}
                    {submittedRecord.specialWishes && (
                      <div className="sm:col-span-2">
                        <span className="text-[10px] uppercase tracking-[0.15em] text-on-surface-variant font-bold block mb-1">
                          Atelier Notes
                        </span>
                        <p className="text-on-surface-variant font-light">{submittedRecord.specialWishes}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 bg-secondary-container hover:bg-surface-container-high text-primary font-semibold text-[13px] px-6 py-3 rounded-full transition-colors cursor-pointer"
                  >
                    {copiedBrief ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copiedBrief ? 'Brief Copied' : 'Copy Trip Brief'}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetInquiry}
                    className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary font-semibold text-[13px] px-6 py-3 rounded-full transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <span className="text-[11px] text-secondary uppercase tracking-[0.2em] font-bold block mb-2">
                    Bespoke Inquiry
                  </span>
                  <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.2] tracking-[-0.01em] text-primary font-normal">
                    Begin Designing Your Ceylon Expedition
                  </h2>
                  <p className="text-[15px] leading-[24px] text-on-surface-variant font-light mt-2">
                    Share your travel aspirations. Our travel designers will curate a personalized itinerary within 24
                    hours.
                  </p>
                </div>

                {selectedJourney && (
                  <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl bg-secondary-container/60 px-4 py-3 text-[13px] text-primary">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-secondary block">
                        Selected Signature Route
                      </span>
                      <span className="font-semibold">
                        {selectedJourney.title} · {selectedJourney.duration} (From $
                        {selectedJourney.pricePerGuest.toLocaleString()} / guest)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onClearSelectedJourney}
                      aria-label="Remove selected journey"
                      className="p-1.5 rounded-full hover:bg-surface/60 text-primary transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {formError && (
                  <div
                    role="alert"
                    className="mb-6 rounded-xl bg-error-container text-on-error-container px-4 py-3 text-[13px] font-medium"
                  >
                    {formError}
                  </div>
                )}

                <form id="inquiryForm" onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="inquiry-full-name"
                        className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-2 font-bold"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Lady Catherine Howard"
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-2 font-bold"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="catherine@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="inquiry-whatsapp"
                        className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-2 font-bold"
                      >
                        WhatsApp Number
                      </label>
                      <input
                        id="inquiry-whatsapp"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+44 7911 123456"
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-country"
                        className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-2 font-bold"
                      >
                        Country of Residence
                      </label>
                      <input
                        id="inquiry-country"
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g. United Kingdom"
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label
                        htmlFor="inquiry-arrival"
                        className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-2 font-bold"
                      >
                        Arrival Date
                      </label>
                      <input
                        id="inquiry-arrival"
                        type="date"
                        value={arrivalDate}
                        onChange={(e) => setArrivalDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-departure"
                        className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-2 font-bold"
                      >
                        Departure Date
                      </label>
                      <input
                        id="inquiry-departure"
                        type="date"
                        value={departureDate}
                        min={arrivalDate || undefined}
                        onChange={(e) => setDepartureDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-guests"
                        className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-2 font-bold"
                      >
                        Number of Guests
                      </label>
                      <select
                        id="inquiry-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                      >
                        <option>2 Adults (Couples)</option>
                        <option>Solo Traveler</option>
                        <option>Small Family (3-4)</option>
                        <option>Private Group (5-8)</option>
                      </select>
                    </div>
                  </div>

                  {/* Destinations multi-select toggles */}
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-3 font-bold">
                      Preferred Regions &amp; Destinations
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {PREFERRED_REGION_OPTIONS.map((region) => {
                        const active = selectedRegions.includes(region);
                        return (
                          <button
                            key={region}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onToggleRegion(region)}
                            className={`px-4 py-2 rounded-full text-[12px] tracking-[0.04em] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              active
                                ? 'bg-secondary-container text-primary'
                                : 'bg-surface-container-low text-on-surface-variant hover:bg-secondary-container/70 hover:text-primary'
                            }`}
                          >
                            {region}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-wishes"
                      className="block text-[11px] uppercase tracking-[0.15em] text-on-surface-variant mb-2 font-bold"
                    >
                      Special Wishes or Preferences
                    </label>
                    <textarea
                      id="inquiry-wishes"
                      rows={3}
                      value={specialWishesDraft}
                      onChange={(e) => onSpecialWishesChange(e.target.value)}
                      placeholder="Tell us about special occasions, dietary needs, preferred pace of travel, or specific hotel styles..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-[15px] focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow"
                    />
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary font-semibold text-[14px] tracking-[0.02em] px-8 py-4 rounded-full shadow-lg transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Send My Travel Request
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                      <Clock className="w-4 h-4 text-primary shrink-0" />
                      <span>Custom proposal delivered within 24 hours</span>
                    </div>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Right Atelier Concierge Sidebar */}
          <div className="lg:col-span-4 flex flex-col space-y-8">
            <div className="bg-primary text-on-primary p-8 rounded-3xl shadow-xl flex flex-col space-y-6">
              <span className="text-[11px] font-bold text-primary-fixed uppercase tracking-widest">
                Instant Concierge
              </span>
              <h3 className="font-display text-[22px] leading-[30px] text-surface font-normal">
                Prefer an unhurried conversation?
              </h3>
              <p className="text-[13px] leading-[1.7] text-surface-container-high/85 font-light">
                Connect directly with our senior travel atelier director in Colombo via WhatsApp for immediate itinerary
                advice or hotel queries.
              </p>
              <button
                type="button"
                onClick={onOpenConciergeDrawer}
                className="inline-flex items-center justify-center gap-2 bg-surface text-primary hover:bg-primary-fixed font-semibold text-[14px] px-6 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-fixed"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </button>
            </div>

            <div className="bg-surface p-8 rounded-3xl shadow-sm space-y-6">
              <h3 className="text-[11px] uppercase text-secondary tracking-widest font-bold">
                Travel Ceylon Atelier HQ
              </h3>
              <div className="space-y-4 text-[13px] text-on-surface-variant">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                  <span>73 Ward Place, Cinnamon Gardens, Colombo 07, Sri Lanka</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />
                  <a
                    href="mailto:concierge@travelceylon.lk"
                    className="hover:text-primary transition-colors underline-offset-4 hover:underline"
                  >
                    concierge@travelceylon.lk
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />
                  <a
                    href="tel:+94112689000"
                    className="hover:text-primary transition-colors tabular-nums"
                  >
                    +94 (11) 268 9000
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-surface-container-highest">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[12px] font-semibold text-primary">SLTDA Certified</span>
                    <span className="text-xs text-on-surface-variant">
                      Sri Lanka Tourism Development Authority
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
