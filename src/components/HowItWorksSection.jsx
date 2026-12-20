import { HOW_IT_WORKS } from '../data/mockData';

export default function HowItWorksSection() {
  return (
    <section className="py-section-sm lg:py-section-lg bg-deep-navy text-on-deep-navy">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-on-deep-navy">How It Works</h2>
          <p className="font-body text-body-md text-light-on-primary-container mt-2">
            From search to keys in hand in three straightforward steps.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-start">
          <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-0.5 bg-light-primary-container" />

          {HOW_IT_WORKS.map((step) => (
            <div key={step.title} className="relative flex flex-col items-center text-center gap-gutter-md">
              <div className="w-16 h-16 rounded-full bg-vibrant-orange text-on-vibrant-orange flex items-center justify-center shadow-lg relative z-10">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {step.icon}
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-on-deep-navy">{step.title}</h3>
              <p className="font-body text-body-md text-light-on-primary-container max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
