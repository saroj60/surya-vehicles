import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoriesSection from './components/CategoriesSection';
import FeaturedCarsSection from './components/FeaturedCarsSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import HowItWorksSection from './components/HowItWorksSection';
import DestinationsSection from './components/DestinationsSection';
import ServiceModesSection from './components/ServiceModesSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
import Footer from './components/Footer';
import CarDetailsModal from './components/CarDetailsModal';
import AuthModal from './components/AuthModal';
import { FEATURED_CARS, PICKUP_LOCATIONS, DROPOFF_LOCATIONS, PICKUP_TIMES, RETURN_TIMES } from './data/mockData';

export default function App() {
  const [searchParams, setSearchParams] = useState({
    mode: 'self-drive',
    pickupLocation: PICKUP_LOCATIONS[0],
    dropoffLocation: DROPOFF_LOCATIONS[0],
    pickupDate: '2026-12-24',
    pickupTime: PICKUP_TIMES[0],
    returnDate: '2026-12-28',
    returnTime: RETURN_TIMES[0],
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [activeMode, setActiveMode] = useState('all');
  const [activeLocation, setActiveLocation] = useState('All');

  const [selectedCar, setSelectedCar] = useState(null);
  const [modalInitialTab, setModalInitialTab] = useState('details');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const filteredCars = useMemo(() => {
    return FEATURED_CARS.filter((car) => {
      const matchesCategory = activeCategory === 'All' || car.category === activeCategory;
      const matchesMode = activeMode === 'all' || car.modes.includes(activeMode);
      const matchesLocation = activeLocation === 'All' || car.locations.includes(activeLocation);
      return matchesCategory && matchesMode && matchesLocation;
    });
  }, [activeCategory, activeMode, activeLocation]);

  const scrollToFleet = () => {
    document.getElementById('featured-cars')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavigateToFleet = (category = 'All', mode = 'all', location = 'All') => {
    setActiveCategory(category);
    setActiveMode(mode);
    setActiveLocation(location);
    scrollToFleet();
  };

  const handleSearchChange = (patch) => {
    setSearchParams((prev) => ({ ...prev, ...patch }));
  };

  const handleSearchSubmit = () => {
    setActiveCategory('All');
    setActiveMode(searchParams.mode);
    setActiveLocation(searchParams.pickupLocation);
    scrollToFleet();
  };

  const handleClearFilters = () => {
    setActiveCategory('All');
    setActiveMode('all');
    setActiveLocation('All');
  };

  const handleOpenCarModal = (car, tab = 'details') => {
    setModalInitialTab(tab);
    setSelectedCar(car);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Navbar
        onNavigateToFleet={handleNavigateToFleet}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          searchParams={searchParams}
          onSearchChange={handleSearchChange}
          onSearchSubmit={handleSearchSubmit}
        />

        <CategoriesSection onSelectCategory={(category) => handleNavigateToFleet(category, 'all', 'All')} />

        <FeaturedCarsSection
          cars={filteredCars}
          activeCategory={activeCategory}
          activeMode={activeMode}
          activeLocation={activeLocation}
          onSelectCategory={setActiveCategory}
          onClearFilters={handleClearFilters}
          onViewDetails={(car) => handleOpenCarModal(car, 'details')}
          onBookNow={(car) => handleOpenCarModal(car, 'book')}
        />

        <WhyChooseUsSection />

        <HowItWorksSection />

        <DestinationsSection
          onExploreDestination={(location) => handleNavigateToFleet('All', 'all', location)}
        />

        <ServiceModesSection
          onSelectMode={(mode) => handleNavigateToFleet('All', mode, 'All')}
        />

        <TestimonialsSection />

        <FaqSection />

        <FinalCtaSection onExploreCars={() => handleNavigateToFleet('All')} />
      </main>

      <Footer onNavigateToFleet={handleNavigateToFleet} />

      {selectedCar && (
        <CarDetailsModal
          car={selectedCar}
          initialTab={modalInitialTab}
          searchParams={searchParams}
          onClose={() => setSelectedCar(null)}
        />
      )}

      {authModalOpen && <AuthModal onClose={() => setAuthModalOpen(false)} />}
    </div>
  );
}
