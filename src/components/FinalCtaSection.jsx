export default function FinalCtaSection({ onExploreCars }) {
  return (
    <section className="py-section-sm lg:py-section-lg bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="rounded-xl bg-deep-navy text-on-deep-navy p-6 sm:p-gutter-xl lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <div className="max-w-xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-deep-navy">
              Ready to Hit the Road?
            </h2>
            <p className="font-body text-body-lg text-light-on-primary-container">
              Book your next journey with Chandra Surya Vehicles today.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-gutter-md w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={onExploreCars}
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-vibrant-orange text-on-vibrant-orange font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Explore Cars
            </button>
            <a
              href="#footer-contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-light-outline bg-light-primary-container text-on-deep-navy font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
