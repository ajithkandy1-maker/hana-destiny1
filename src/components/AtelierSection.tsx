import {
  PenTool,
  IdCard,
  CarFront,
  Award,
  SlidersHorizontal,
  Headset,
  Star,
} from 'lucide-react';
import { ATELIER_PILLARS, BRAND_ASSETS, TESTIMONIALS, type AtelierPillar } from '../data/travelData';
import { SafeImage } from './SafeImage';

function PillarIcon({ name }: { name: AtelierPillar['iconName'] }) {
  const cls = 'w-6 h-6';
  switch (name) {
    case 'design':
      return <PenTool className={cls} strokeWidth={1.75} />;
    case 'badge':
      return <IdCard className={cls} strokeWidth={1.75} />;
    case 'car':
      return <CarFront className={cls} strokeWidth={1.75} />;
    case 'award':
      return <Award className={cls} strokeWidth={1.75} />;
    case 'tune':
      return <SlidersHorizontal className={cls} strokeWidth={1.75} />;
    case 'concierge':
      return <Headset className={cls} strokeWidth={1.75} />;
  }
}

export function AtelierSection() {
  return (
    <>
      {/* Why Travel Ceylon (Atelier Advantages) */}
      <section className="w-full bg-surface py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[11px] text-secondary uppercase tracking-[0.2em] font-bold block mb-2">
              Our Standard of Excellence
            </span>
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.2] tracking-[-0.01em] text-primary font-normal">
              The Travel Ceylon Atelier
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface-variant font-light mt-3">
              We operate as private curators, blending seamless comfort with deep local integrity to deliver
              transformative island travels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ATELIER_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="p-8 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-primary mb-6">
                  <PillarIcon name={pillar.iconName} />
                </div>
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[13px] leading-[1.7] text-on-surface-variant font-light">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us / Philosophy */}
      <section id="about-us" className="w-full bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual Arch */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[4/5] rounded-t-[200px] rounded-b-2xl overflow-hidden shadow-xl bg-surface-container">
                <SafeImage
                  src={BRAND_ASSETS.philosophyImage}
                  alt="Traditional Sri Lankan stilt fishermen in ocean water at sunset gentle waves golden twilight architectural travel photography"
                  fallbackTitle="Southern Coast Heritage"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-surface p-6 rounded-2xl shadow-lg max-w-xs hidden sm:block">
                <p className="font-display text-2xl text-primary font-normal leading-snug">
                  “Travel slow, listen closely, tread gently.”
                </p>
                <span className="block text-[11px] font-bold tracking-[0.15em] text-secondary uppercase mt-2">
                  — Head Naturalist, Travel Ceylon
                </span>
              </div>
            </div>

            {/* Story Content */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              <span className="text-[11px] text-secondary uppercase tracking-[0.2em] font-bold">
                Our Philosophy
              </span>
              <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.2] tracking-[-0.01em] text-primary font-normal">
                More Than a Holiday.
                <br />A Journey Into Sri Lanka.
              </h2>
              <p className="text-[17px] sm:text-[18px] leading-[1.6] text-on-surface-variant font-light">
                At Travel Ceylon, we believe every journey should tell a story. We help discerning travelers discover
                the raw beauty, nuanced culture, extraordinary wildlife, and legendary warmth of Sri Lanka through
                personalized, low-impact private exploration.
              </p>
              <p className="text-[15px] leading-[24px] text-on-surface-variant font-light">
                Rooted in Geoffrey Bawa&apos;s architectural ethos of living seamlessly in harmony with tropical
                landscapes, we collaborate exclusively with locally owned eco-lodges, historic colonial heritage homes,
                and community conservation projects to preserve our sacred island for future generations.
              </p>

              <div className="pt-4 grid grid-cols-3 gap-6 border-t border-surface-container-highest">
                <div>
                  <span className="font-display text-3xl font-medium text-primary block tabular-nums">12+</span>
                  <span className="text-xs text-on-surface-variant font-light">
                    Years Curating Private Island Expeditions
                  </span>
                </div>
                <div>
                  <span className="font-display text-3xl font-medium text-primary block tabular-nums">100%</span>
                  <span className="text-xs text-on-surface-variant font-light">
                    Tailored Bespoke Private Routes
                  </span>
                </div>
                <div>
                  <span className="font-display text-3xl font-medium text-primary block tabular-nums">99.4%</span>
                  <span className="text-xs text-on-surface-variant font-light">
                    Guest Satisfaction &amp; Recommendation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Testimonials */}
      <section className="w-full bg-surface py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] text-secondary uppercase tracking-[0.2em] font-bold block mb-2">
              Guest Reflections
            </span>
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.2] tracking-[-0.01em] text-primary font-normal">
              Words From Our Travelers
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface-variant font-light mt-3">
              Unfiltered memories and reflections from bespoke journeys across our island.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.id}
                className="p-8 rounded-2xl bg-surface-container-low shadow-sm flex flex-col justify-between space-y-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-600 mb-4" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-[17px] h-[17px] fill-amber-600 text-amber-600" />
                    ))}
                  </div>
                  <p className="text-[15px] leading-[1.65] text-on-surface italic font-light">{review.quote}</p>
                </div>

                <div className="pt-4 border-t border-surface-container-highest">
                  <span className="text-[14px] font-semibold text-primary block">{review.author}</span>
                  <span className="text-xs text-on-surface-variant block mt-0.5">{review.location}</span>
                  <span className="text-[11px] text-secondary block mt-1">{review.journeyTaken}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
