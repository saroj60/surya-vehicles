import { WHY_CHOOSE_US } from '../data/mockData';

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-section-sm lg:py-section-lg bg-light-surface scroll-mt-20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="max-w-2xl mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-deep-navy">Why Choose Chandra Surya Vehicles</h2>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Built to international rental standards for complete peace of mind on every Nepal highway.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {WHY_CHOOSE_US.map((item) => (
            <article
              key={item.title}
              className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <div className="w-11 h-11 rounded-md bg-orange-tint text-on-orange-tint flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {item.icon}
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-deep-navy">{item.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
