export default function ServiceModesSection({ onSelectMode }) {
  return (
    <section id="service-modes" className="py-section-sm lg:py-section-lg bg-light-surface-container-low scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-5 sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full bg-orange-tint text-on-orange-tint font-label text-label-md">
                Self Drive
              </span>
              <h2 className="font-headline text-headline-lg text-deep-navy">Drive Your Own Adventure</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Enjoy complete freedom and flexibility with well-maintained hatchbacks, EVs, and SUVs ready for your own itinerary.
              </p>
              <ul className="flex flex-col gap-gutter-sm pt-2">
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                  <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Valid Nepali or International Driving Permit accepted</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                  <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Outside-valley route permits arranged prior to pickup</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
                  <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Comprehensive insurance and 24/7 roadside backup</span>
                </li>
              </ul>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onSelectMode('self-drive')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                <span>Browse Self Drive Cars</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="bg-deep-navy text-on-deep-navy rounded-lg p-5 sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full bg-vibrant-orange text-on-vibrant-orange font-label text-label-md">
                Chauffeur Drive
              </span>
              <h2 className="font-headline text-headline-lg text-on-deep-navy">Travel in Comfort</h2>
              <p className="font-body text-body-lg text-light-on-primary-container">
                Professional drivers for comfortable and stress-free journeys across mountain highways, corporate visits, and family tours.
              </p>
              <ul className="flex flex-col gap-gutter-sm pt-2">
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-deep-navy">
                  <span className="material-symbols-outlined text-vibrant-orange text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Zero security deposit required on chauffeur bookings</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-deep-navy">
                  <span className="material-symbols-outlined text-vibrant-orange text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Vetted, uniformed drivers fluent in Nepali &amp; English</span>
                </li>
                <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-deep-navy">
                  <span className="material-symbols-outlined text-vibrant-orange text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Ideal for Mustang, Pokhara, and airport transfers</span>
                </li>
              </ul>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onSelectMode('with-driver')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-md bg-vibrant-orange text-on-vibrant-orange font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                <span>Book With Driver</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
