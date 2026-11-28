import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  Calendar,
  MapPin,
  Bookmark,
  Check,
  ArrowRight,
  Sparkles,
  MessageCircle,
  Send,
  ExternalLink,
  Trash2,
} from 'lucide-react';
import {
  LEGAL_DOCUMENTS,
  type Destination,
  type Journey,
  type ExperienceItem,
} from '../data/travelData';
import { SafeImage } from './SafeImage';

function useEscapeClose(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);
}

/* ---------------- Destination Detail Modal ---------------- */
interface DestinationModalProps {
  destination: Destination | null;
  isSaved: boolean;
  isInInquiry: boolean;
  onToggleSave: (id: string) => void;
  onAddToInquiry: (destination: Destination) => void;
  onClose: () => void;
}

export function DestinationModal({
  destination,
  isSaved,
  isInInquiry,
  onToggleSave,
  onAddToInquiry,
  onClose,
}: DestinationModalProps) {
  useEscapeClose(Boolean(destination), onClose);
  if (!destination) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/45 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dest-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface rounded-3xl shadow-2xl border border-surface-container-highest"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 sm:h-72 bg-surface-container">
          <SafeImage
            src={destination.image}
            alt={destination.alt}
            fallbackTitle={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/90 hover:bg-surface text-primary flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-surface">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-fixed block mb-1">
              {destination.province} · {destination.elevationOrCoast}
            </span>
            <h2 id="dest-modal-title" className="font-display text-3xl sm:text-4xl font-normal">
              {destination.name}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-[16px] leading-relaxed text-on-surface-variant font-light">
            {destination.editorialNote}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-surface-container-highest text-[13px]">
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-secondary block">
                  Optimal Season
                </span>
                <span className="text-primary font-medium">{destination.bestSeason}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-secondary block">
                  Curated Sanctuary Stays
                </span>
                <span className="text-primary font-medium">{destination.curatedStays.join(' · ')}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary mb-3">
              Signature Atelier Moments
            </h3>
            <ul className="space-y-2.5">
              {destination.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-[14px] text-on-surface-variant font-light">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleSave(destination.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-secondary-container text-primary'
                  : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-primary text-primary' : ''}`} />
              {isSaved ? 'Saved in Shortlist' : 'Save Destination'}
            </button>

            <button
              type="button"
              onClick={() => onAddToInquiry(destination)}
              className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
            >
              {isInInquiry ? (
                <>
                  <Check className="w-4 h-4" />
                  Included · Plan With {destination.name}
                </>
              ) : (
                <>
                  Include {destination.name} in Inquiry
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Journey Itinerary Modal ---------------- */
interface JourneyModalProps {
  journey: Journey | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onRequestItinerary: (journey: Journey) => void;
  onClose: () => void;
}

export function JourneyModal({
  journey,
  isSaved,
  onToggleSave,
  onRequestItinerary,
  onClose,
}: JourneyModalProps) {
  useEscapeClose(Boolean(journey), onClose);
  if (!journey) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/45 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="journey-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface rounded-3xl shadow-2xl border border-surface-container-highest"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 sm:h-72 bg-surface-container">
          <SafeImage
            src={journey.image}
            alt={journey.alt}
            fallbackTitle={journey.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close itinerary details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/90 hover:bg-surface text-primary flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-surface">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-fixed block mb-1">
                {journey.category} · {journey.duration}
              </span>
              <h2 id="journey-modal-title" className="font-display text-3xl sm:text-4xl font-normal">
                {journey.title}
              </h2>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[10px] uppercase tracking-[0.15em] text-primary-fixed block">
                Private Expedition From
              </span>
              <span className="text-2xl font-display tabular-nums">
                ${journey.pricePerGuest.toLocaleString()}
              </span>
              <span className="text-xs text-surface-container-high/80"> / guest</span>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-primary bg-surface-container-low px-4 py-3 rounded-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-secondary mr-1">Route:</span>
            {journey.routeStops.map((stop, idx) => (
              <span key={stop} className="inline-flex items-center gap-2 font-medium">
                {stop}
                {idx < journey.routeStops.length - 1 && (
                  <span className="text-secondary/60" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Day-by-Day Route */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary">
                Curated Day-by-Day Rhythm
              </h3>
              <div className="space-y-4">
                {journey.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-highest/70"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-secondary tabular-nums">
                        {step.day}
                      </span>
                      <span className="text-[11px] text-primary font-medium">{step.location}</span>
                    </div>
                    <h4 className="font-display text-[18px] text-primary mb-1">{step.title}</h4>
                    <p className="text-[13px] leading-relaxed text-on-surface-variant font-light">{step.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Tier */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-5 rounded-2xl bg-surface-container-low space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-secondary block">
                  Accommodation Tier
                </span>
                <p className="font-display text-[18px] text-primary">{journey.accommodationTier}</p>
              </div>

              <div className="p-5 rounded-2xl bg-surface-container-low space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-secondary block">
                  Included In This Expedition
                </span>
                <ul className="space-y-2.5">
                  {journey.inclusions.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[13px] text-on-surface-variant font-light">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-surface-container-highest flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleSave(journey.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-secondary-container text-primary'
                  : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-primary text-primary' : ''}`} />
              {isSaved ? 'Saved in Shortlist' : 'Save Journey'}
            </button>

            <button
              type="button"
              onClick={() => onRequestItinerary(journey)}
              className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-[14px] font-semibold px-7 py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
            >
              Request This Itinerary
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Experience Spotlight Modal ---------------- */
interface ExperienceModalProps {
  experience: ExperienceItem | null;
  onAddExperienceWish: (experience: ExperienceItem) => void;
  onClose: () => void;
}

export function ExperienceModal({ experience, onAddExperienceWish, onClose }: ExperienceModalProps) {
  useEscapeClose(Boolean(experience), onClose);
  if (!experience) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/45 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="exp-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface rounded-3xl shadow-2xl border border-surface-container-highest"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 bg-surface-container">
          <SafeImage
            src={experience.image}
            alt={experience.alt}
            fallbackTitle={experience.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close experience details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/90 hover:bg-surface text-primary flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-surface">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary-fixed block mb-1">
              {experience.bestWindow} · {experience.duration}
            </span>
            <h2 id="exp-modal-title" className="font-display text-3xl font-normal">
              {experience.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-[15px] leading-relaxed text-on-surface-variant font-light">
            {experience.atelierDetail}
          </p>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary mb-3">
              Atelier Inclusions
            </h3>
            <ul className="space-y-2.5">
              {experience.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-[14px] text-on-surface-variant font-light">
                  <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => onAddExperienceWish(experience)}
              className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
            >
              Add Experience to My Inquiry
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Saved Shortlist Drawer ---------------- */
interface SavedShortlistDrawerProps {
  isOpen: boolean;
  savedDestinations: Destination[];
  savedJourneys: Journey[];
  onRemoveDestination: (id: string) => void;
  onRemoveJourney: (id: string) => void;
  onSelectDestination: (dest: Destination) => void;
  onSelectJourney: (journey: Journey) => void;
  onProceedToInquiry: () => void;
  onClose: () => void;
}

export function SavedShortlistDrawer({
  isOpen,
  savedDestinations,
  savedJourneys,
  onRemoveDestination,
  onRemoveJourney,
  onSelectDestination,
  onSelectJourney,
  onProceedToInquiry,
  onClose,
}: SavedShortlistDrawerProps) {
  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  const isEmpty = savedDestinations.length === 0 && savedJourneys.length === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-primary/40 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved Trip Shortlist"
    >
      <div
        className="w-full max-w-md h-full bg-surface shadow-2xl flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-surface-container-highest">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary block">
                Your Private Dossier
              </span>
              <h2 className="font-display text-2xl text-primary font-normal">Saved Shortlist</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close saved shortlist"
              className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container text-primary flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {isEmpty ? (
            <div className="py-12 text-center space-y-3">
              <Bookmark className="w-8 h-8 text-secondary/60 mx-auto" strokeWidth={1.5} />
              <p className="font-display text-lg text-primary">Your atelier shortlist is empty</p>
              <p className="text-[13px] text-on-surface-variant font-light max-w-xs mx-auto">
                Open any destination or signature journey card and tap &ldquo;Save&rdquo; to build your personal Sri
                Lanka route.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {savedJourneys.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary">
                    Signature Journeys
                  </h3>
                  {savedJourneys.map((journey) => (
                    <div
                      key={journey.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-surface-container-low"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectJourney(journey);
                        }}
                        className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                      >
                        <SafeImage
                          src={journey.image}
                          alt={journey.title}
                          className="w-12 h-12 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <span className="font-display text-[15px] text-primary block">{journey.title}</span>
                          <span className="text-xs text-on-surface-variant tabular-nums">
                            {journey.duration} · ${journey.pricePerGuest.toLocaleString()}
                          </span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveJourney(journey.id)}
                        aria-label={`Remove ${journey.title}`}
                        className="p-2 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {savedDestinations.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary">
                    Saved Provinces &amp; Stops
                  </h3>
                  {savedDestinations.map((dest) => (
                    <div
                      key={dest.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-surface-container-low"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectDestination(dest);
                        }}
                        className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                      >
                        <SafeImage
                          src={dest.image}
                          alt={dest.name}
                          className="w-12 h-12 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <span className="font-display text-[15px] text-primary block">{dest.name}</span>
                          <span className="text-xs text-on-surface-variant">{dest.province}</span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveDestination(dest.id)}
                        aria-label={`Remove ${dest.name}`}
                        className="p-2 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 border-t border-surface-container-highest bg-surface-container-low">
          <button
            type="button"
            onClick={onProceedToInquiry}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary font-semibold text-[14px] px-6 py-3.5 rounded-full transition-colors cursor-pointer"
          >
            Send Shortlist to Travel Designer
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Legal & Charter Modal ---------------- */
interface LegalModalProps {
  docKey: 'privacy' | 'terms' | 'protocol' | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  useEscapeClose(Boolean(docKey), onClose);
  if (!docKey) return null;

  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/45 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-surface rounded-3xl shadow-2xl border border-surface-container-highest p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-surface-container-highest">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary block mb-1">
              {doc.subtitle}
            </span>
            <h2 id="legal-modal-title" className="font-display text-2xl sm:text-3xl text-primary font-normal">
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container text-primary flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5">
          {doc.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-display text-[18px] text-primary">{section.heading}</h3>
              <p className="text-[14px] leading-relaxed text-on-surface-variant font-light">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Floating WhatsApp Concierge Widget ---------------- */
interface WhatsAppConciergeWidgetProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
}

export function WhatsAppConciergeWidget({ isOpen, onToggleOpen, onClose }: WhatsAppConciergeWidgetProps) {
  const [quickNote, setQuickNote] = useState('');
  const [sentNote, setSentNote] = useState(false);

  useEscapeClose(isOpen, onClose);

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!quickNote.trim()) return;
    setSentNote(true);
  };

  return (
    <aside className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Colombo Concierge Desk"
          className="w-[320px] sm:w-[350px] bg-surface rounded-3xl shadow-[0_20px_50px_-10px_rgba(24,61,50,0.28)] border border-surface-container-highest overflow-hidden"
        >
          <div className="bg-primary text-on-primary p-5 flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-fixed block">
                Colombo Atelier Desk
              </span>
              <h3 className="font-display text-lg text-surface font-normal mt-0.5">
                Speak With a Senior Curator
              </h3>
              <p className="text-xs text-surface-container-high/80 font-light mt-1">
                Typically replies in under 15 minutes during Sri Lanka hours.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close concierge widget"
              className="p-1.5 rounded-full hover:bg-primary-container text-surface transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {sentNote ? (
              <div className="rounded-2xl bg-surface-container-low p-4 space-y-2 text-[13px]">
                <p className="font-semibold text-primary">Message queued for our Colombo desk</p>
                <p className="text-on-surface-variant font-light">
                  Continue directly on WhatsApp or await an email response from{' '}
                  <span className="text-primary font-medium">concierge@travelceylon.lk</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSentNote(false);
                    setQuickNote('');
                  }}
                  className="text-xs font-semibold text-primary underline underline-offset-4 cursor-pointer"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-3">
                <label htmlFor="concierge-quick-note" className="block text-[11px] font-bold uppercase tracking-wider text-secondary">
                  Quick Question
                </label>
                <textarea
                  id="concierge-quick-note"
                  rows={2}
                  value={quickNote}
                  onChange={(e) => setQuickNote(e.target.value)}
                  placeholder="Ask about seasonal monsoon coasts, Yala safaris, or availability..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[13px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-[13px] font-semibold py-2.5 px-4 rounded-full transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Note to Desk
                </button>
              </form>
            )}

            <div className="pt-3 border-t border-surface-container-highest flex items-center justify-between text-xs">
              <span className="text-on-surface-variant tabular-nums">+94 77 123 4567</span>
              <a
                href={`https://wa.me/94771234567${quickNote.trim() ? `?text=${encodeURIComponent(quickNote.trim())}` : ''}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline underline-offset-4"
              >
                Open WhatsApp
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={isOpen}
        aria-label="Chat on WhatsApp with Travel Ceylon Concierge"
        className="inline-flex items-center gap-2.5 bg-surface/92 hover:bg-surface text-primary border border-secondary-container px-4 py-2.5 rounded-full shadow-[0_12px_36px_-8px_rgba(24,61,50,0.22)] backdrop-blur-md transition-all duration-200 hover:scale-[1.03] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
          <MessageCircle className="w-3.5 h-3.5 text-primary" />
        </div>
        <span className="text-[12px] tracking-[0.04em] font-semibold text-primary whitespace-nowrap">
          WhatsApp Concierge
        </span>
      </button>
    </aside>
  );
}
