import { useState } from 'react';

export default function Navbar({ onNavigateToFleet, onOpenAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action) => {
    setMobileMenuOpen(false);
    action?.();
  };

  return (
    <header className="sticky top-0 z-50 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-gutter-md">
        <a
          href="#home"
          className="flex items-center gap-2 sm:gap-gutter-sm min-w-0"
          onClick={() => handleLinkClick(() => onNavigateToFleet('All'))}
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-deep-navy text-on-deep-navy flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg sm:text-headline-sm text-vibrant-orange" aria-hidden="true">
              directions_car
            </span>
          </span>
          <span className="font-headline text-[15px] sm:text-title-lg text-deep-navy tracking-tight truncate">
            Chandra Surya <span className="text-light-secondary">Vehicles</span>
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-gutter-lg">
          <a href="#home" className="font-label text-label-lg text-light-secondary whitespace-nowrap">
            Home
          </a>
          <a
            href="#featured-cars"
            onClick={() => onNavigateToFleet('All')}
            className="font-label text-label-lg text-deep-navy hover:text-light-secondary transition-colors duration-state-change whitespace-nowrap"
          >
            Rent a Car
          </a>
          <a
            href="#featured-cars"
            onClick={() => onNavigateToFleet('All', 'self-drive')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-deep-navy transition-colors duration-state-change whitespace-nowrap"
          >
            Self Drive
          </a>
          <a
            href="#featured-cars"
            onClick={() => onNavigateToFleet('All', 'with-driver')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-deep-navy transition-colors duration-state-change whitespace-nowrap"
          >
            Chauffeur Drive
          </a>
          <a
            href="#service-modes"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-deep-navy transition-colors duration-state-change whitespace-nowrap"
          >
            Long-Term Rental
          </a>
          <a
            href="#why-choose-us"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-deep-navy transition-colors duration-state-change whitespace-nowrap"
          >
            About Us
          </a>
          <a
            href="#footer-contact"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-deep-navy transition-colors duration-state-change whitespace-nowrap"
          >
            Contact
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={onOpenAuth}
            className="font-label text-label-lg text-deep-navy hover:text-light-secondary transition-colors duration-state-change whitespace-nowrap"
          >
            Login / Sign Up
          </button>
          <a
            href="#featured-cars"
            onClick={() => onNavigateToFleet('All')}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-vibrant-orange text-on-vibrant-orange font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
          >
            <span>Book a Car</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-deep-navy shrink-0"
        >
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md shadow-lg">
          <div className="flex flex-col gap-1">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-light-secondary py-2.5 px-2 rounded-md hover:bg-light-surface-container-low"
            >
              Home
            </a>
            <a
              href="#featured-cars"
              onClick={() => handleLinkClick(() => onNavigateToFleet('All'))}
              className="font-label text-label-lg text-deep-navy py-2.5 px-2 rounded-md hover:bg-light-surface-container-low"
            >
              Rent a Car
            </a>
            <a
              href="#featured-cars"
              onClick={() => handleLinkClick(() => onNavigateToFleet('All', 'self-drive'))}
              className="font-label text-label-lg text-light-on-surface-variant py-2.5 px-2 rounded-md hover:bg-light-surface-container-low"
            >
              Self Drive
            </a>
            <a
              href="#featured-cars"
              onClick={() => handleLinkClick(() => onNavigateToFleet('All', 'with-driver'))}
              className="font-label text-label-lg text-light-on-surface-variant py-2.5 px-2 rounded-md hover:bg-light-surface-container-low"
            >
              Chauffeur Drive
            </a>
            <a
              href="#service-modes"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-light-on-surface-variant py-2.5 px-2 rounded-md hover:bg-light-surface-container-low"
            >
              Long-Term Rental
            </a>
            <a
              href="#why-choose-us"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-light-on-surface-variant py-2.5 px-2 rounded-md hover:bg-light-surface-container-low"
            >
              About Us
            </a>
            <a
              href="#footer-contact"
              onClick={() => setMobileMenuOpen(false)}
              className="font-label text-label-lg text-light-on-surface-variant py-2.5 px-2 rounded-md hover:bg-light-surface-container-low"
            >
              Contact
            </a>
            <div className="pt-3 mt-1 border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => handleLinkClick(onOpenAuth)}
                className="w-full sm:w-auto py-2.5 font-label text-label-lg text-deep-navy text-center border border-light-outline-variant rounded-md"
              >
                Login / Sign Up
              </button>
              <a
                href="#featured-cars"
                onClick={() => handleLinkClick(() => onNavigateToFleet('All'))}
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-vibrant-orange text-on-vibrant-orange font-label text-label-lg"
              >
                Book a Car
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
