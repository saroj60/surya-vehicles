import { useState, useEffect } from 'react';
import {
  FEATURED_CARS,
  PICKUP_LOCATIONS,
  DROPOFF_LOCATIONS,
  PICKUP_TIMES,
  RETURN_TIMES,
  getWhatsAppInquiryUrl,
} from '../data/mockData';

export default function HeroSection({
  searchParams,
  onSearchChange,
  onSearchSubmit,
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = FEATURED_CARS;
  const currentCar = slides[activeSlide] || slides[0];

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="home" className="relative bg-light-surface-container-low pb-8 lg:pb-12">
      {/* Full-Bleed Cinematic Sliding Hero */}
      <div
        className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[610px] w-full overflow-hidden bg-deep-navy flex flex-col justify-between"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Full-bleed Background Slides with Crossfade + Subtle Zoom */}
        {slides.map((car, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={car.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
              }`}
            >
              <img
                src={car.image}
                alt={car.alt}
                className={`w-full h-full object-cover object-center transition-transform duration-[5000ms] ease-out ${
                  isActive ? 'scale-100' : 'scale-105'
                }`}
              />
            </div>
          );
        })}

        {/* Crisp Directional Gradient: Strong behind left text, clear over vehicle on right */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep-navy/80 via-deep-navy/65 to-deep-navy/90 sm:bg-gradient-to-r sm:from-deep-navy/95 sm:via-deep-navy/60 sm:to-deep-navy/10 z-[1]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-40 bg-gradient-to-t from-deep-navy/90 via-deep-navy/35 to-transparent z-[1]" />

        {/* Main Hero Content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-gutter-md lg:px-gutter-lg pt-10 sm:pt-14 lg:pt-20 pb-6 sm:pb-8 flex-1 flex flex-col justify-center">
          <div className="max-w-2xl flex flex-col gap-3 sm:gap-gutter-md">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-on-deep-navy">
              <span className="w-2 h-2 rounded-full bg-vibrant-orange animate-pulse shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm sm:text-label-md tracking-wide">
                Nepal&apos;s Trusted Fleet · {currentCar.category}
              </span>
            </div>

            {/* Bold Headline */}
            <h1 className="font-headline text-[30px] leading-[1.15] sm:text-display-md md:text-display-lg text-on-deep-navy tracking-tight text-balance drop-shadow-sm">
              Ride Across Nepal in Our{' '}
              <span className="text-vibrant-orange">{currentCar.name}</span>
            </h1>

            {/* Subtitle */}
            <p className="font-body text-body-md sm:text-body-lg text-white/90 max-w-xl text-pretty">
              Reliable Nepali vehicles for Kathmandu, Pokhara, Chitwan, Lumbini, and Mustang — with instant pricing on WhatsApp.
            </p>

            {/* Active Vehicle Quick Specs Strip */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1">
              {currentCar.specs.map((spec) => (
                <span
                  key={spec.label}
                  className="inline-flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md bg-white/15 backdrop-blur-md border border-white/20 text-white font-label text-[11px] sm:text-label-sm"
                >
                  <span className="material-symbols-outlined text-body-lg sm:text-title-md text-vibrant-orange" aria-hidden="true">
                    {spec.icon}
                  </span>
                  {spec.label}
                </span>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
              <a
                href={getWhatsAppInquiryUrl(currentCar.name)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-md bg-success text-on-success font-label text-label-md sm:text-label-lg shadow-lg hover:opacity-95 transition-all"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>Inquire Price on WhatsApp</span>
              </a>
              <a
                href="#featured-cars"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-md bg-white/15 backdrop-blur-md border border-white/30 text-white font-label text-label-md sm:text-label-lg hover:bg-white/25 transition-all"
              >
                <span>View All Vehicles</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_downward
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Thumbnail Switcher Bar + Prev/Next */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-gutter-md lg:px-gutter-lg pb-6 sm:pb-14 lg:pb-16 flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3 sm:gap-4">
          {/* 4 Clickable Vehicle Thumbnail Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 flex-1 max-w-2xl">
            {slides.map((car, index) => {
              const isActive = index === activeSlide;
              return (
                <button
                  key={car.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`group relative overflow-hidden rounded-lg p-1.5 text-left transition-all duration-300 backdrop-blur-md border ${
                    isActive
                      ? 'bg-white/25 border-vibrant-orange shadow-lg'
                      : 'bg-deep-navy/55 border-white/20 hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={car.image}
                      alt={car.alt}
                      className="w-10 h-8 sm:w-12 sm:h-9 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-label text-[11px] sm:text-label-sm text-white truncate">{car.name}</p>
                      <p className="hidden sm:block font-body text-[11px] text-white/75 truncate">{car.category}</p>
                    </div>
                  </div>
                  {/* Progress indicator bar */}
                  {isActive && !isPaused && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20">
                      <div key={activeSlide} className="h-full bg-vibrant-orange animate-slide-progress" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Prev / Next Arrows */}
          <div className="hidden sm:flex items-center gap-2 self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous vehicle"
              className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-vibrant-orange hover:border-vibrant-orange flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next vehicle"
              className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-vibrant-orange hover:border-vibrant-orange flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Booking Search Widget overlapping Hero */}
      <div className="relative z-20 max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg mt-4 sm:-mt-8 lg:-mt-12">
        <div className="bg-light-surface text-light-on-surface rounded-xl p-4 sm:p-gutter-lg shadow-xl border border-light-outline-variant">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-gutter-md pb-gutter-md mb-gutter-md border-b border-light-outline-variant">
            <div className="inline-flex w-full sm:w-auto rounded-md bg-light-surface-container-low p-1" role="group" aria-label="Rental Type">
              <button
                type="button"
                onClick={() => onSearchChange({ mode: 'self-drive' })}
                className={`flex-1 sm:flex-none px-4 py-2 rounded-sm font-label text-label-md transition-colors duration-state-change ${
                  searchParams.mode === 'self-drive'
                    ? 'bg-deep-navy text-on-deep-navy'
                    : 'text-light-on-surface-variant hover:text-deep-navy'
                }`}
              >
                Self Drive
              </button>
              <button
                type="button"
                onClick={() => onSearchChange({ mode: 'with-driver' })}
                className={`flex-1 sm:flex-none px-4 py-2 rounded-sm font-label text-label-md transition-colors duration-state-change ${
                  searchParams.mode === 'with-driver'
                    ? 'bg-deep-navy text-on-deep-navy'
                    : 'text-light-on-surface-variant hover:text-deep-navy'
                }`}
              >
                With Driver
              </button>
            </div>
            <div className="flex items-center gap-gutter-md text-light-on-surface-variant">
              <span className="inline-flex items-center gap-gutter-xs font-body text-body-sm">
                <span className="material-symbols-outlined text-title-md text-success" aria-hidden="true">
                  check_circle
                </span>
                Free cancellation up to 24h
              </span>
              <span className="hidden sm:inline-flex items-center gap-gutter-xs font-body text-body-sm">
                <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                  flight_land
                </span>
                TIA Airport Pickup Available
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-md items-end">
            <label className="flex flex-col gap-gutter-xs lg:col-span-2">
              <span className="font-label text-label-md text-deep-navy">Pickup Location</span>
              <select
                value={searchParams.pickupLocation}
                onChange={(e) => onSearchChange({ pickupLocation: e.target.value })}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
              >
                {PICKUP_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs lg:col-span-2">
              <span className="font-label text-label-md text-deep-navy">Drop-off Location</span>
              <select
                value={searchParams.dropoffLocation}
                onChange={(e) => onSearchChange({ dropoffLocation: e.target.value })}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
              >
                {DROPOFF_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs lg:col-span-2">
              <span className="font-label text-label-md text-deep-navy">Pickup Date</span>
              <input
                type="date"
                value={searchParams.pickupDate}
                onChange={(e) => onSearchChange({ pickupDate: e.target.value })}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs lg:col-span-1">
              <span className="font-label text-label-md text-deep-navy">Pickup Time</span>
              <select
                value={searchParams.pickupTime}
                onChange={(e) => onSearchChange({ pickupTime: e.target.value })}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-2 py-2.5 font-body text-body-sm text-light-on-surface focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
              >
                {PICKUP_TIMES.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs sm:col-span-2 lg:col-span-2">
              <span className="font-label text-label-md text-deep-navy">Return Date &amp; Time</span>
              <div className="grid grid-cols-[1fr_auto] gap-gutter-xs">
                <input
                  type="date"
                  value={searchParams.returnDate}
                  min={searchParams.pickupDate}
                  onChange={(e) => onSearchChange({ returnDate: e.target.value })}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-2 py-2.5 font-body text-body-sm text-light-on-surface focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
                />
                <select
                  value={searchParams.returnTime}
                  onChange={(e) => onSearchChange({ returnTime: e.target.value })}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-2 py-2.5 font-body text-body-sm text-light-on-surface focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
                >
                  {RETURN_TIMES.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </label>

            <button
              type="submit"
              className="lg:col-span-3 w-full inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded-md bg-vibrant-orange text-on-vibrant-orange font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                search
              </span>
              <span>Search Available Vehicles</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
