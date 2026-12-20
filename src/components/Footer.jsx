export default function Footer({ onNavigateToFleet }) {
  return (
    <footer id="footer-contact" className="bg-deep-navy text-on-deep-navy border-t border-light-primary-container">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-xl pb-gutter-xl border-b border-light-primary-container">
          <div className="lg:col-span-2 flex flex-col gap-gutter-md">
            <a href="#home" className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-md bg-vibrant-orange text-on-vibrant-orange flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  directions_car
                </span>
              </span>
              <span className="font-headline text-title-lg text-on-deep-navy">
                Chandra Surya <span className="text-vibrant-orange">Vehicles</span>
              </span>
            </a>
            <p className="font-body text-body-md text-light-on-primary-container max-w-sm">
              Nepal&apos;s premier self-drive, chauffeur-driven, and long-term car rental platform. Verified vehicles, transparent NPR rates, and 24/7 roadside support.
            </p>
            <div className="flex items-center gap-gutter-sm">
              <a
                href="https://wa.me/9779869207233"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-md bg-success text-on-success font-label text-label-md hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp: +977 9869207233</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-deep-navy mb-1">Quick Links</h3>
            <a href="#home" className="font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange">
              Home
            </a>
            <button
              type="button"
              onClick={() => onNavigateToFleet('All')}
              className="text-left font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange"
            >
              All Cars
            </button>
            <button
              type="button"
              onClick={() => onNavigateToFleet('All', 'self-drive')}
              className="text-left font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange"
            >
              Self Drive
            </button>
            <button
              type="button"
              onClick={() => onNavigateToFleet('All', 'with-driver')}
              className="text-left font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange"
            >
              Chauffeur Drive
            </button>
            <a
              href="#service-modes"
              className="font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange"
            >
              Long-Term Rental
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-deep-navy mb-1">Our Fleet</h3>
            <button
              type="button"
              onClick={() => onNavigateToFleet('EV Car')}
              className="text-left font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange"
            >
              Car - EV MG
            </button>
            <button
              type="button"
              onClick={() => onNavigateToFleet('4WD SUV')}
              className="text-left font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange"
            >
              Mahindra Scorpio
            </button>
            <button
              type="button"
              onClick={() => onNavigateToFleet('Hiace Van')}
              className="text-left font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange"
            >
              Toyota Hiace
            </button>
            <button
              type="button"
              onClick={() => onNavigateToFleet('Bus')}
              className="text-left font-body text-body-sm text-light-on-primary-container hover:text-vibrant-orange"
            >
              Tourist Bus
            </button>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-deep-navy mb-1">Contact</h3>
            <p className="font-body text-body-sm text-light-on-primary-container">Lazimpat, Kathmandu 44600, Nepal</p>
            <p className="font-body text-body-sm text-light-on-primary-container">info@chandrasuryavehicles.com</p>
            <p className="font-body text-body-sm text-light-on-primary-container tabular-nums">+977 9869207233</p>
            <div className="flex items-center gap-gutter-sm pt-2">
              {['FB', 'IG', 'IN'].map((label) => (
                <a
                  key={label}
                  href="#footer-contact"
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-light-primary-container flex items-center justify-center text-on-deep-navy hover:bg-vibrant-orange hover:text-on-vibrant-orange transition-colors"
                >
                  <span className="font-label text-label-sm">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-light-on-primary-container">
          <p className="font-body text-body-sm">© 2026 Chandra Surya Vehicles. All rights reserved.</p>
          <div className="flex items-center gap-gutter-lg">
            <a href="#footer-contact" className="font-body text-body-sm hover:text-on-deep-navy">
              Privacy Policy
            </a>
            <a href="#footer-contact" className="font-body text-body-sm hover:text-on-deep-navy">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
