import { CAR_CATEGORIES } from '../data/mockData';

export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section className="py-section-sm lg:py-section-lg bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-lg text-deep-navy">Popular Car Categories</h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Choose the right vehicle class for city streets, valley highways, or mountain passes.
            </p>
          </div>
          <a
            href="#featured-cars"
            onClick={() => onSelectCategory('All')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-deep-navy hover:text-vibrant-orange transition-colors duration-state-change"
          >
            <span>Browse all categories</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {CAR_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.filterValue)}
              className="group text-left rounded-lg border border-light-outline-variant bg-light-surface overflow-hidden hover:border-deep-navy transition-colors duration-state-change flex flex-col"
            >
              <div className="w-full aspect-[16/10] bg-light-surface-container-low overflow-hidden">
                <img
                  src={category.image}
                  alt={category.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
              <div className="p-gutter-md">
                <h3 className="font-headline text-title-md text-deep-navy">{category.name}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {category.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
