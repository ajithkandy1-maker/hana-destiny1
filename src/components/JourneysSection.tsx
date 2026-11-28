import { JOURNEYS, type Journey } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface JourneysSectionProps {
  selectedJourneyId: string | null;
  onViewJourney: (journey: Journey) => void;
}

export function JourneysSection({ selectedJourneyId, onViewJourney }: JourneysSectionProps) {
  return (
    <section id="journeys" className="w-full bg-surface py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] text-secondary uppercase tracking-[0.2em] font-bold block mb-2">
            Bespoke Expeditions
          </span>
          <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.2] tracking-[-0.01em] text-primary font-normal">
            Signature Travel Journeys
          </h2>
          <p className="text-[15px] leading-[24px] text-on-surface-variant font-light mt-3">
            Thoughtfully paced itineraries crafted with private chauffeurs, heritage boutique villas, and immersive
            cultural access.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {JOURNEYS.map((journey) => {
            const isSelected = selectedJourneyId === journey.id;
            return (
              <article
                key={journey.id}
                onClick={() => onViewJourney(journey)}
                className={`bg-surface-container-low rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer ${
                  isSelected ? 'ring-2 ring-primary' : ''
                }`}
              >
                <div className="relative h-60 overflow-hidden bg-surface-container">
                  <SafeImage
                    src={journey.image}
                    alt={journey.alt}
                    fallbackTitle={journey.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3.5 py-1 rounded-full text-[12px] tracking-[0.06em] font-semibold text-primary tabular-nums">
                    {journey.duration}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div>
                    <span className="text-[10px] text-secondary uppercase tracking-widest font-bold block mb-1">
                      {journey.category}
                    </span>
                    <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary mb-2">
                      {journey.title}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant font-light line-clamp-3">
                      {journey.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-surface-container-highest flex items-center justify-between gap-2">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-on-surface-variant">
                        From
                      </span>
                      <span className="text-[14px] font-bold text-primary tabular-nums">
                        ${journey.pricePerGuest.toLocaleString()}{' '}
                        <span className="font-normal text-xs text-on-surface-variant">/ guest</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewJourney(journey);
                      }}
                      className="bg-primary text-on-primary text-[12px] tracking-[0.04em] font-semibold px-4 py-2 rounded-full hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      View Journey
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
