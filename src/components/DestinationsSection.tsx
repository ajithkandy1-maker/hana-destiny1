import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { DESTINATIONS, type Destination } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface DestinationsSectionProps {
  selectedInquiryTags: string[];
  onSelectDestination: (destination: Destination) => void;
}

const FILTER_OPTIONS = ['All Provinces', 'Highlands & Tea', 'Cultural Triangle', 'South & Coast', 'Wildlife'] as const;
type FilterOption = (typeof FILTER_OPTIONS)[number];

export function DestinationsSection({ selectedInquiryTags, onSelectDestination }: DestinationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Provinces');

  const visibleDestinations =
    activeFilter === 'All Provinces'
      ? DESTINATIONS
      : DESTINATIONS.filter((dest) => dest.filterGroup === activeFilter);

  return (
    <section id="destinations" className="w-full bg-surface-container-low py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-[11px] text-secondary uppercase tracking-[0.2em] font-bold block mb-2">
              Curated Provinces
            </span>
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.2] tracking-[-0.01em] text-primary font-normal">
              Iconic Sri Lankan Landscapes
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-on-surface-variant max-w-md font-light">
            From ancient boulder fortresses towering above jungle canopies to emerald highland valleys and coastal
            colonial ramparts.
          </p>
        </div>

        {/* Region Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12" role="tablist" aria-label="Filter destinations by region">
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option)}
                className={`px-4 py-2 rounded-full text-[12px] tracking-[0.04em] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface text-on-surface-variant hover:bg-secondary-container/60 hover:text-primary'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleDestinations.map((dest) => {
            const isAddedToTrip = selectedInquiryTags.includes(dest.inquiryTag);
            return (
              <article
                key={dest.id}
                onClick={() => onSelectDestination(dest)}
                className="group bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden rounded-t-2xl bg-surface-container">
                  <SafeImage
                    src={dest.image}
                    alt={dest.alt}
                    fallbackTitle={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-surface/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.12em] text-primary uppercase">
                    {dest.province}
                  </div>
                  {isAddedToTrip && (
                    <div
                      title="Included in your inquiry preferences"
                      className="absolute top-4 right-4 bg-primary text-on-primary px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide inline-flex items-center gap-1 shadow-sm"
                    >
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                      In Inquiry
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary mb-2">
                      {dest.name}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant mb-4">{dest.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDestination(dest);
                    }}
                    className="text-[12px] tracking-[0.06em] text-primary font-semibold inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all cursor-pointer self-start focus-visible:outline-none focus-visible:underline"
                  >
                    Explore Destination
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
