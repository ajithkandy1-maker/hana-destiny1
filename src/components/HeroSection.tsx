import { Users, Compass, Leaf, BadgeCheck } from 'lucide-react';
import { BRAND_ASSETS } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreJourneys: () => void;
  onPlanTrip: () => void;
}

export function HeroSection({ onExploreJourneys, onPlanTrip }: HeroSectionProps) {
  return (
    <section id="home" className="relative w-full bg-surface pt-12 pb-24 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-8 z-10">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-secondary" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-secondary font-bold">
                Sri Lanka · Private Travel Experiences
              </span>
            </div>

            <h1
              className="font-display text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.12] tracking-[-0.02em] text-primary font-normal"
              style={{ textWrap: 'balance' }}
            >
              Find your Sri Lanka, one quiet road at a time.
            </h1>

            <p className="text-[17px] sm:text-[18px] leading-[1.6] text-on-surface-variant max-w-xl font-light">
              From misty mountain landscapes and golden beaches to ancient rock fortresses and unforgettable wildlife
              encounters, discover the untamed serenity of Sri Lanka with meticulously tailored private itineraries and
              genuine local wisdom.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreJourneys}
                className="inline-flex items-center justify-center bg-primary-container text-on-primary font-semibold text-[14px] tracking-[0.02em] px-8 py-3.5 rounded-full shadow-[0_12px_28px_-6px_rgba(24,61,50,0.24)] hover:bg-primary transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Explore Journeys
              </button>
              <button
                type="button"
                onClick={onPlanTrip}
                className="inline-flex items-center justify-center bg-secondary-container text-on-secondary-fixed-variant hover:bg-surface-container-high font-semibold text-[14px] tracking-[0.02em] px-8 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Plan Your Trip
              </button>
            </div>

            {/* Feature highlights */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              <div className="flex items-center gap-2">
                <Users className="w-[18px] h-[18px] text-secondary shrink-0" strokeWidth={1.75} />
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                  Max 8 Guests
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Compass className="w-[18px] h-[18px] text-secondary shrink-0" strokeWidth={1.75} />
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                  Local Guides
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-[18px] h-[18px] text-secondary shrink-0" strokeWidth={1.75} />
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                  Low-Impact
                </span>
              </div>
            </div>
          </div>

          {/* Right Visual Arch Column */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] lg:max-w-[530px] aspect-[4/5] rounded-t-[240px] rounded-b-2xl overflow-hidden shadow-[0_24px_48px_-12px_rgba(24,61,50,0.18)] bg-surface-container">
              <SafeImage
                src={BRAND_ASSETS.heroImage}
                alt="Misty tea plantations in Nuwara Eliya, Sri Lanka"
                fallbackTitle="Ceylon Highlands"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent pointer-events-none" />

              {/* Floating Credential Badge Overlay */}
              <div className="absolute bottom-6 right-6 left-6 sm:left-auto sm:max-w-xs bg-surface/92 backdrop-blur-md rounded-full px-5 py-3 shadow-[0_12px_32px_-4px_rgba(24,61,50,0.16)] flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-[18px] h-[18px] text-primary" strokeWidth={2} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] tracking-[0.04em] text-on-surface font-semibold leading-tight">
                    Twelve years of guiding
                  </span>
                  <span className="text-[11px] text-on-surface-variant leading-tight">
                    Private atelier for curated expeditions
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle organic background accent */}
            <div
              className="absolute -top-10 -right-10 w-72 h-72 bg-secondary-container/40 rounded-full blur-3xl pointer-events-none -z-10"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
