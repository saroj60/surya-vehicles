import { useState } from 'react';
import { FAQS } from '../data/mockData';

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-section-sm lg:py-section-lg bg-light-surface-container-low">
      <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="text-center mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-deep-navy">Frequently Asked Questions</h2>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Clear answers on documents, deposits, self-drive rules, and airport pickup.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-gutter-md text-left font-headline text-title-md text-deep-navy"
                >
                  <span>{faq.question}</span>
                  <span
                    className={`material-symbols-outlined text-title-lg text-light-on-surface-variant transition-transform duration-state-change shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
