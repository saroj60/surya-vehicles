import { TESTIMONIALS } from '../data/mockData';

export default function TestimonialsSection() {
  return (
    <section className="py-section-sm lg:py-section-lg bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="max-w-2xl mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-deep-navy">Trusted by Travelers Across Nepal</h2>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Verified feedback from international visitors and local commuters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-0.5 text-vibrant-orange" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="material-symbols-outlined text-title-md material-symbols-filled"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">{item.quote}</p>
              </div>
              <div className="flex items-center gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                <div className="w-11 h-11 rounded-full bg-deep-navy text-on-deep-navy font-headline text-title-md flex items-center justify-center shrink-0">
                  {item.initials}
                </div>
                <div>
                  <h3 className="font-headline text-title-md text-deep-navy">{item.name}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{item.trip}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
