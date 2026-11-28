import { useState, useEffect, useMemo } from 'react';
import {
  DESTINATIONS,
  JOURNEYS,
  type Destination,
  type Journey,
  type ExperienceItem,
} from './data/travelData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DestinationsSection } from './components/DestinationsSection';
import { JourneysSection } from './components/JourneysSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { AtelierSection } from './components/AtelierSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import {
  DestinationModal,
  JourneyModal,
  ExperienceModal,
  SavedShortlistDrawer,
  LegalModal,
  WhatsAppConciergeWidget,
} from './components/Modals';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedRegions, setSelectedRegions] = useState<string[]>(['Sigiriya Rock', 'Galle Ramparts']);
  const [selectedJourneyId, setSelectedJourneyId] = useState<string | null>(null);
  const [specialWishesDraft, setSpecialWishesDraft] = useState<string>('');

  const [savedDestinationIds, setSavedDestinationIds] = useState<string[]>([]);
  const [savedJourneyIds, setSavedJourneyIds] = useState<string[]>([]);

  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [activeJourney, setActiveJourney] = useState<Journey | null>(null);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState<boolean>(false);
  const [legalDocKey, setLegalDocKey] = useState<'privacy' | 'terms' | 'protocol' | null>(null);
  const [conciergeOpen, setConciergeOpen] = useState<boolean>(false);

  // Track active scroll section for header underline
  useEffect(() => {
    const sectionIds = ['home', 'destinations', 'journeys', 'experiences', 'about-us', 'plan-trip'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      if (current === 'plan-trip') {
        current = 'contact';
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToSection = (sectionId: string) => {
    const targetId = sectionId === 'contact' ? 'plan-trip' : sectionId;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleInquiryRegion = (region: string) => {
    setSelectedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]
    );
  };

  const toggleSavedDestination = (id: string) => {
    setSavedDestinationIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSavedJourney = (id: string) => {
    setSavedJourneyIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddDestinationToInquiry = (destination: Destination) => {
    setSelectedRegions((prev) =>
      prev.includes(destination.inquiryTag) ? prev : [...prev, destination.inquiryTag]
    );
    setActiveDestination(null);
    navigateToSection('plan-trip');
  };

  const handleRequestJourney = (journey: Journey) => {
    setSelectedJourneyId(journey.id);
    setSelectedRegions((prev) => {
      const merged = new Set([...prev, ...journey.preferredTags]);
      return Array.from(merged);
    });
    setActiveJourney(null);
    navigateToSection('plan-trip');
  };

  const handleAddExperienceWish = (experience: ExperienceItem) => {
    setSelectedRegions((prev) =>
      prev.includes(experience.relatedTag) ? prev : [...prev, experience.relatedTag]
    );
    setSpecialWishesDraft((prev) => {
      const addition = `Interested in: ${experience.title} (${experience.subtitle}).`;
      if (prev.includes(experience.title)) return prev;
      return prev.trim() ? `${prev.trim()}\n${addition}` : addition;
    });
    setActiveExperience(null);
    navigateToSection('plan-trip');
  };

  const savedDestinations = useMemo(
    () => DESTINATIONS.filter((d) => savedDestinationIds.includes(d.id)),
    [savedDestinationIds]
  );

  const savedJourneys = useMemo(
    () => JOURNEYS.filter((j) => savedJourneyIds.includes(j.id)),
    [savedJourneyIds]
  );

  const handleProceedFromSaved = () => {
    setSelectedRegions((prev) => {
      const tags = [
        ...prev,
        ...savedDestinations.map((d) => d.inquiryTag),
        ...savedJourneys.flatMap((j) => j.preferredTags),
      ];
      return Array.from(new Set(tags));
    });
    if (savedJourneys.length > 0 && !selectedJourneyId) {
      setSelectedJourneyId(savedJourneys[0].id);
    }
    setSavedDrawerOpen(false);
    navigateToSection('plan-trip');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar
        activeSection={activeSection}
        savedCount={savedDestinationIds.length + savedJourneyIds.length}
        onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
        onNavigate={navigateToSection}
      />

      <main className="w-full pt-20 bg-surface flex-1">
        <HeroSection
          onExploreJourneys={() => navigateToSection('journeys')}
          onPlanTrip={() => navigateToSection('plan-trip')}
        />

        <DestinationsSection
          selectedInquiryTags={selectedRegions}
          onSelectDestination={(dest) => setActiveDestination(dest)}
        />

        <JourneysSection
          selectedJourneyId={selectedJourneyId}
          onViewJourney={(journey) => setActiveJourney(journey)}
        />

        <ExperiencesSection onSelectExperience={(exp) => setActiveExperience(exp)} />

        <AtelierSection />

        <InquirySection
          selectedRegions={selectedRegions}
          onToggleRegion={toggleInquiryRegion}
          selectedJourneyId={selectedJourneyId}
          onClearSelectedJourney={() => setSelectedJourneyId(null)}
          specialWishesDraft={specialWishesDraft}
          onSpecialWishesChange={setSpecialWishesDraft}
          onOpenConciergeDrawer={() => setConciergeOpen(true)}
        />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onSelectDestinationById={(dest) => setActiveDestination(dest)}
        onOpenLegalModal={(key) => setLegalDocKey(key)}
        onOpenConciergeDrawer={() => setConciergeOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <DestinationModal
        destination={activeDestination}
        isSaved={activeDestination ? savedDestinationIds.includes(activeDestination.id) : false}
        isInInquiry={activeDestination ? selectedRegions.includes(activeDestination.inquiryTag) : false}
        onToggleSave={toggleSavedDestination}
        onAddToInquiry={handleAddDestinationToInquiry}
        onClose={() => setActiveDestination(null)}
      />

      <JourneyModal
        journey={activeJourney}
        isSaved={activeJourney ? savedJourneyIds.includes(activeJourney.id) : false}
        onToggleSave={toggleSavedJourney}
        onRequestItinerary={handleRequestJourney}
        onClose={() => setActiveJourney(null)}
      />

      <ExperienceModal
        experience={activeExperience}
        onAddExperienceWish={handleAddExperienceWish}
        onClose={() => setActiveExperience(null)}
      />

      <SavedShortlistDrawer
        isOpen={savedDrawerOpen}
        savedDestinations={savedDestinations}
        savedJourneys={savedJourneys}
        onRemoveDestination={toggleSavedDestination}
        onRemoveJourney={toggleSavedJourney}
        onSelectDestination={(dest) => setActiveDestination(dest)}
        onSelectJourney={(journey) => setActiveJourney(journey)}
        onProceedToInquiry={handleProceedFromSaved}
        onClose={() => setSavedDrawerOpen(false)}
      />

      <LegalModal docKey={legalDocKey} onClose={() => setLegalDocKey(null)} />

      <WhatsAppConciergeWidget
        isOpen={conciergeOpen}
        onToggleOpen={() => setConciergeOpen((prev) => !prev)}
        onClose={() => setConciergeOpen(false)}
      />
    </div>
  );
}
