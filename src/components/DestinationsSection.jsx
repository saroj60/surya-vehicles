import { DESTINATIONS } from '../data/mockData';

export default function DestinationsSection({ onExploreDestination }) {
  return (
    <section className="py-section-sm lg:py-section-lg bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg text-deep-navy">Popular Destinations</h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Explore Nepal&apos;s iconic valleys, lakes, heritage cities, and Himalayan trails.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="group relative rounded-lg overflow-hidden aspect-[4/3] bg-deep-navy">
              <img
                src={dest.image}
                alt={dest.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-gutter-lg flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-gutter-md">
                <div>
                  <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-deep-navy">{dest.name}</h3>
                  <p className="font-body text-body-sm text-light-on-primary-container">{dest.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onExploreDestination(dest.locationFilter)}
                  className="self-start sm:self-auto inline-flex items-center gap-gutter-xs px-4 py-2 rounded-md bg-vibrant-orange text-on-vibrant-orange font-label text-label-md hover:opacity-90 transition-opacity shrink-0"
                >
                  Explore Cars
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
