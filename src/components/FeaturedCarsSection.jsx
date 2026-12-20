import CarCard from './CarCard';

const FILTER_TABS = ['All', 'EV Car', '4WD SUV', 'Hiace Van', 'Bus'];

export default function FeaturedCarsSection({
  cars,
  activeCategory,
  activeMode,
  activeLocation,
  onSelectCategory,
  onClearFilters,
  onViewDetails,
  onBookNow,
}) {
  const hasFilters = activeCategory !== 'All' || activeMode !== 'all' || activeLocation !== 'All';

  return (
    <section id="featured-cars" className="py-section-sm lg:py-section-lg bg-light-surface-container-low scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-lg text-deep-navy">Featured Cars</h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Verified Nepali vehicles ready for your route — message us on WhatsApp for pricing and availability.
            </p>
          </div>
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-deep-navy font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change self-start"
          >
            <span>View All Cars</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Interactive Category Filter Chips */}
        <div className="flex flex-nowrap sm:flex-wrap items-center gap-gutter-sm mb-gutter-lg overflow-x-auto pb-1 -mx-gutter-md px-gutter-md sm:mx-0 sm:px-0">
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectCategory(tab)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change border whitespace-nowrap ${
                  isActive
                    ? 'bg-deep-navy text-on-deep-navy border-deep-navy'
                    : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-deep-navy hover:text-deep-navy'
                }`}
              >
                {tab}
              </button>
            );
          })}

          {hasFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-label text-label-md text-light-secondary hover:bg-orange-tint transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
              Reset filters
              {activeLocation !== 'All' ? ` (${activeLocation})` : ''}
            </button>
          )}
        </div>

        {cars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} onViewDetails={onViewDetails} onBookNow={onBookNow} />
            ))}
          </div>
        ) : (
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span className="w-12 h-12 rounded-full bg-orange-tint text-on-orange-tint flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                search_off
              </span>
            </span>
            <div>
              <h3 className="font-headline text-title-lg text-deep-navy">No matching vehicles</h3>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                Try clearing your location, category, or rental mode filters to see our full fleet.
              </p>
            </div>
            <button
              type="button"
              onClick={onClearFilters}
              className="px-5 py-2.5 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-md hover:opacity-90 transition-opacity"
            >
              Show All Cars
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
