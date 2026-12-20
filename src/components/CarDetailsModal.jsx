import { useEffect } from 'react';
import { getWhatsAppInquiryUrl } from '../data/mockData';

export default function CarDetailsModal({ car, searchParams, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!car) return null;

  const extraDetails = `Pickup: ${searchParams.pickupLocation} (${searchParams.pickupDate}) to ${searchParams.returnDate}. Mode: ${
    searchParams.mode === 'self-drive' ? 'Self Drive' : 'With Driver'
  }.`;
  const whatsappUrl = getWhatsAppInquiryUrl(car.name, extraDetails);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/70 p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface text-light-on-surface rounded-xl border border-light-outline-variant shadow-2xl max-w-2xl w-full overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-light-surface-container-low">
          <img src={car.image} alt={car.alt} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/80 via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface/95 text-deep-navy flex items-center justify-center hover:bg-light-surface transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-gutter-md text-on-deep-navy">
            <div>
              <p className="font-label text-label-md text-vibrant-orange uppercase tracking-wide">
                {car.year} · {car.category}
              </p>
              <h2 id="car-modal-title" className="font-headline text-headline-md">
                {car.name}
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-surface/95 text-deep-navy font-label text-label-sm shrink-0">
              {car.badge.label}
            </span>
          </div>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <p className="font-body text-body-md text-light-on-surface-variant">{car.description}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
            {car.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-md bg-light-surface-container-low p-3 flex flex-col items-center text-center gap-1"
              >
                <span className="material-symbols-outlined text-title-lg text-deep-navy" aria-hidden="true">
                  {spec.icon}
                </span>
                <span className="font-label text-label-md text-light-on-surface">{spec.label}</span>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-headline text-title-md text-deep-navy mb-2">Included Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
              {car.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface"
                >
                  <span className="material-symbols-outlined text-title-md text-success" aria-hidden="true">
                    check_circle
                  </span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-light-surface-container-low p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border border-light-outline-variant">
            <div>
              <p className="font-label text-label-lg text-deep-navy">Want the best rate for your trip?</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Message us on WhatsApp with your dates &amp; route for instant pricing.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-success text-on-success font-label text-label-lg hover:opacity-90 transition-opacity shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
