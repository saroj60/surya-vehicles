import { getWhatsAppInquiryUrl } from '../data/mockData';

const BADGE_CLASSES = {
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  orange: 'bg-orange-tint text-on-orange-tint',
};

export default function CarCard({ car, onViewDetails }) {
  const badgeStyle = BADGE_CLASSES[car.badge.variant] || BADGE_CLASSES.success;
  const whatsappUrl = getWhatsAppInquiryUrl(car.name);

  return (
    <article className="bg-light-surface rounded-lg border border-light-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-state-change flex flex-col h-full">
      <div className="relative aspect-[16/10] bg-light-surface-container-low overflow-hidden">
        <img src={car.image} alt={car.alt} className="w-full h-full object-cover" />
        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label text-label-sm ${badgeStyle}`}>
          {car.badge.label}
        </span>
      </div>

      <div className="p-gutter-md flex flex-col gap-gutter-md flex-1">
        <header>
          <h3 className="font-headline text-title-lg text-deep-navy">{car.name}</h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {car.year} · {car.category}
          </p>
        </header>

        <div className="grid grid-cols-2 gap-gutter-sm pt-2 border-t border-light-outline-variant">
          {car.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center gap-gutter-xs text-light-on-surface-variant font-body text-body-sm"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {spec.icon}
              </span>
              <span>{spec.label}</span>
            </div>
          ))}
        </div>

        <footer className="flex flex-col gap-2 pt-2 mt-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-success text-on-success font-label text-label-md hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>Inquire Price on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onViewDetails(car)}
            className="w-full inline-flex items-center justify-center px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface text-deep-navy font-label text-label-md hover:bg-light-surface-container-low transition-colors"
          >
            View Details
          </button>
        </footer>
      </div>
    </article>
  );
}
