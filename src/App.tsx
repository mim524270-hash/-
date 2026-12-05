import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SavedSpotsProvider } from './context/SavedSpotsContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SpotsExplorer } from './components/SpotsExplorer';
import { ItinerariesSection } from './components/ItinerariesSection';
import { CustomTripBuilder } from './components/CustomTripBuilder';
import { DistrictsMapSection } from './components/DistrictsMapSection';
import { AboutProjectSection } from './components/AboutProjectSection';
import { TouristHandbook } from './components/TouristHandbook';
import { Footer } from './components/Footer';
import { SpotDetailModal } from './components/SpotDetailModal';
import { SavedTripDrawer } from './components/SavedTripDrawer';
import { Spot } from './data/jeddahSpots';

const MainApp: React.FC = () => {
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Top Bar */}
      <Navbar onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)} />

      {/* Main Content Container */}
      <main className="flex-1">
        {/* 1. Hero Banner */}
        <Hero />

        {/* 2. Top Curated Spots Explorer with Filters */}
        <SpotsExplorer onSelectSpot={(spot) => setSelectedSpot(spot)} />

        {/* 3. Curated Shortcut Itineraries (يختصر لهم الأماكن) */}
        <ItinerariesSection onSelectSpot={(spot) => setSelectedSpot(spot)} />

        {/* 4. Interactive Custom Trip Builder */}
        <CustomTripBuilder onSelectSpot={(spot) => setSelectedSpot(spot)} />

        {/* 5. Districts & Geo Navigation Map (يسهل عليهم الوصول) */}
        <DistrictsMapSection onSelectSpot={(spot) => setSelectedSpot(spot)} />

        {/* 6. About Jeddah Plus Project Section (الرؤية والركائز) */}
        <AboutProjectSection />

        {/* 7. Tourist Handbook & Practical Tips */}
        <TouristHandbook />
      </main>

      {/* Footer */}
      <Footer />

      {/* Spot Detail Modal */}
      <SpotDetailModal
        spot={selectedSpot}
        onClose={() => setSelectedSpot(null)}
      />

      {/* My Saved Travel Plan Drawer */}
      <SavedTripDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        onSelectSpot={(spot) => setSelectedSpot(spot)}
      />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <SavedSpotsProvider>
        <MainApp />
      </SavedSpotsProvider>
    </LanguageProvider>
  );
}
