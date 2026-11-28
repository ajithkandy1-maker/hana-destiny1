import { useState } from 'react';
import { Globe, Mail, Share2, MapPin, MessageCircle, Compass } from 'lucide-react';
import { BRAND_ASSETS, DESTINATIONS, type Destination } from '../data/travelData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectDestinationById: (destination: Destination) => void;
  onOpenLegalModal: (docKey: 'privacy' | 'terms' | 'protocol') => void;
  onOpenConciergeDrawer: () => void;
}

export function Footer({
  onNavigate,
  onSelectDestinationById,
  onOpenLegalModal,
  onOpenConciergeDrawer,
}: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  const footerDestinations = [
    { label: 'Sigiriya Fortress', id: 'sigiriya' },
    { label: 'Ella Highlands', id: 'ella' },
    { label: 'Galle Fort Ramparts', id: 'galle' },
    { label: 'Sacred Kandy', id: 'kandy' },
    { label: 'Yala Sanctuaries', id: 'yala' },
    { label: 'Mirissa Coast', id: 'mirissa' },
  ];

  const handleOpenDestination = (destId: string) => {
    const found = DESTINATIONS.find((d) => d.id === destId);
    if (found) {
      onSelectDestinationById(found);
    }
  };

  return (
    <footer className="w-full bg-primary-container text-surface-container-high pt-16 pb-10 border-t border-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-on-primary-container/20">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              {!logoError ? (
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Travel Ceylon Logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-8 w-auto object-contain brightness-0 invert opacity-90"
                />
              ) : (
                <Compass className="w-7 h-7 text-primary-fixed" />
              )}
              <div className="flex flex-col">
                <span className="font-display text-[22px] text-surface font-medium leading-none">Travel Ceylon</span>
                <span className="text-[10px] font-bold text-primary-fixed-dim tracking-[0.18em] mt-1 uppercase">
                  Sri Lanka Atelier
                </span>
              </div>
            </div>

            <p className="text-[14px] leading-[23px] text-surface-container-high/80 max-w-sm font-light">
              At Travel Ceylon, we believe every journey should tell a story. Handcrafted expeditions through
              mist-veiled Ceylon peaks, sun-bleached ramparts, and sacred wildlife sanctuaries.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('destinations')}
                aria-label="Explore Sri Lanka Destinations"
                className="w-9 h-9 rounded-full bg-primary/60 border border-on-primary-container/30 flex items-center justify-center text-surface-container-high hover:bg-surface hover:text-primary transition-all cursor-pointer"
              >
                <Globe className="w-[17px] h-[17px]" />
              </button>
              <a
                href="mailto:concierge@travelceylon.lk"
                aria-label="Email Enquiries"
                className="w-9 h-9 rounded-full bg-primary/60 border border-on-primary-container/30 flex items-center justify-center text-surface-container-high hover:bg-surface hover:text-primary transition-all"
              >
                <Mail className="w-[17px] h-[17px]" />
              </a>
              <button
                type="button"
                onClick={onOpenConciergeDrawer}
                aria-label="Open Concierge Desk"
                className="w-9 h-9 rounded-full bg-primary/60 border border-on-primary-container/30 flex items-center justify-center text-surface-container-high hover:bg-surface hover:text-primary transition-all cursor-pointer"
              >
                <Share2 className="w-[17px] h-[17px]" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <span className="block text-[11px] font-bold text-primary-fixed uppercase tracking-[0.18em]">
              Navigation
            </span>
            <ul className="space-y-2 text-[13px]">
              {[
                { id: 'home', label: 'Home Atelier' },
                { id: 'journeys', label: 'Curated Journeys' },
                { id: 'destinations', label: 'Iconic Destinations' },
                { id: 'experiences', label: 'Bespoke Experiences' },
                { id: 'about-us', label: 'Our Philosophy' },
                { id: 'plan-trip', label: 'Private Enquiries' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-surface-container-high/80 hover:text-surface transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Destinations */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block text-[11px] font-bold text-primary-fixed uppercase tracking-[0.18em]">
              Key Destinations
            </span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
              {footerDestinations.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenDestination(item.id)}
                  className="text-left text-surface-container-high/80 hover:text-surface transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Concierge Desk */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block text-[11px] font-bold text-primary-fixed uppercase tracking-[0.18em]">
              Concierge Desk
            </span>
            <div className="space-y-2.5 text-[13px] text-surface-container-high/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-[17px] h-[17px] text-primary-fixed-dim shrink-0 mt-0.5" />
                <span>73 Ward Place, Cinnamon Gardens, Colombo 07, Sri Lanka</span>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-[17px] h-[17px] text-primary-fixed-dim shrink-0" />
                <span className="tabular-nums">WhatsApp: +94 77 123 4567</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-[17px] h-[17px] text-primary-fixed-dim shrink-0" />
                <span>concierge@travelceylon.lk</span>
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('plan-trip')}
                  className="inline-block text-[11px] font-bold text-primary-fixed-dim hover:text-surface underline underline-offset-4 tracking-[0.15em] transition-colors uppercase cursor-pointer"
                >
                  Bespoke Itinerary Desk →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-surface-container-high/65">
          <p>© 2026 Travel Ceylon Atelier (Pvt) Ltd. All rights reserved. Handcrafted in Sri Lanka.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-surface transition-colors cursor-pointer"
            >
              Privacy Charter
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="hover:text-surface transition-colors cursor-pointer"
            >
              Terms of Bespoke Travel
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('protocol')}
              className="hover:text-surface transition-colors cursor-pointer"
            >
              Guest Protocol
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
