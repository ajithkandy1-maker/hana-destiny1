import { useState, useEffect } from 'react';
import { User, Menu, X, Compass } from 'lucide-react';
import { BRAND_ASSETS } from '../data/travelData';

interface NavbarProps {
  activeSection: string;
  savedCount: number;
  onOpenSavedDrawer: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'journeys', label: 'Journeys' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'about-us', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, savedCount, onOpenSavedDrawer, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-xl border-b border-surface-container-highest shadow-[0_1px_8px_rgba(0,0,0,0.03)] transition-all duration-300">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-lg"
        >
          {!logoError ? (
            <img
              src={BRAND_ASSETS.logo}
              alt="Travel Ceylon Logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
              <Compass className="w-4 h-4" />
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-display text-[22px] text-primary font-medium tracking-tight leading-none whitespace-nowrap">
              Travel Ceylon
            </span>
            <span className="text-[10px] font-bold text-secondary tracking-[0.2em] mt-0.5 uppercase whitespace-nowrap">
              Sri Lanka Travel Experiences
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[14px] tracking-[0.02em] transition-colors py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded ${
                  isActive
                    ? 'text-primary font-semibold border-b border-primary'
                    : 'font-semibold text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('plan-trip')}
            className="hidden sm:inline-flex items-center justify-center bg-primary-container hover:bg-primary text-on-primary font-semibold text-[14px] tracking-[0.02em] px-6 py-2.5 rounded-full transition-all duration-200 shadow-[0_4px_16px_rgba(24,61,50,0.12)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Plan Your Trip
          </button>

          <button
            type="button"
            onClick={onOpenSavedDrawer}
            aria-label={`Open saved itinerary shortlist (${savedCount} saved)`}
            title="Saved Trip Shortlist"
            className="relative w-10 h-10 rounded-full bg-primary hover:bg-primary-container text-on-primary flex items-center justify-center shadow-sm shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.8} />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary-container text-primary text-[10px] font-bold flex items-center justify-center border border-surface tabular-nums">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container text-primary flex items-center justify-center transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-surface border-t border-surface-container-highest px-6 py-5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`py-2 px-3 rounded-xl text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-secondary-container/70 text-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('plan-trip')}
              className="mt-2 w-full inline-flex items-center justify-center bg-primary-container hover:bg-primary text-on-primary font-semibold text-[14px] px-6 py-3 rounded-full transition-colors cursor-pointer"
            >
              Plan Your Trip
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
