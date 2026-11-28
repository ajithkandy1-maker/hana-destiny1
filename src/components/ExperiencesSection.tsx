import {
  PawPrint,
  TrainFront,
  Coffee,
  Landmark,
  Umbrella,
  Waves,
  UtensilsCrossed,
  Heart,
} from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface ExperiencesSectionProps {
  onSelectExperience: (experience: ExperienceItem) => void;
}

function ExperienceIcon({ name }: { name: ExperienceItem['iconName'] }) {
  const cls = 'w-6 h-6 text-primary-fixed mb-1.5';
  switch (name) {
    case 'pets':
      return <PawPrint className={cls} strokeWidth={1.75} />;
    case 'train':
      return <TrainFront className={cls} strokeWidth={1.75} />;
    case 'coffee':
      return <Coffee className={cls} strokeWidth={1.75} />;
    case 'temple':
      return <Landmark className={cls} strokeWidth={1.75} />;
    case 'beach':
      return <Umbrella className={cls} strokeWidth={1.75} />;
    case 'surfing':
      return <Waves className={cls} strokeWidth={1.75} />;
    case 'restaurant':
      return <UtensilsCrossed className={cls} strokeWidth={1.75} />;
    case 'favorite':
      return <Heart className={cls} strokeWidth={1.75} />;
  }
}

export function ExperiencesSection({ onSelectExperience }: ExperiencesSectionProps) {
  return (
    <section id="experiences" className="w-full bg-surface-container py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[11px] text-secondary uppercase tracking-[0.2em] font-bold block mb-2">
              Moments of Wonder
            </span>
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.2] tracking-[-0.01em] text-primary font-normal">
              Unforgettable Island Experiences
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-on-surface-variant max-w-md font-light">
            Deep, sensory encounters crafted to connect you personally with the heritage, biodiversity, and spirit of
            Sri Lanka.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {EXPERIENCES.map((exp) => (
            <button
              key={exp.id}
              type="button"
              onClick={() => onSelectExperience(exp)}
              className="relative group rounded-2xl overflow-hidden aspect-[4/5] shadow-sm text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <SafeImage
                src={exp.image}
                alt={exp.alt}
                fallbackTitle={exp.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-surface">
                <ExperienceIcon name={exp.iconName} />
                <h3 className="font-display text-[17px] sm:text-[18px] leading-snug text-surface font-normal">
                  {exp.title}
                </h3>
                <span className="text-xs text-surface-container-high/90 font-light block mt-0.5">
                  {exp.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
