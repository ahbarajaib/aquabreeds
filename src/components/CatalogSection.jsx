import { useState } from 'react';
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  buildCatalogWhatsAppUrl,
} from '../data/catalogLoader';
import FishPhoto from './FishPhoto';
import { WhatsAppIcon } from './Icons';

export default function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categoryCounts = CATALOG_ITEMS.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const visibleItems =
    activeCategory === 'all'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="catalog" aria-labelledby="catalog-heading" className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="catalog-heading"
            className="font-display text-3xl font-semibold text-emerald-50 sm:text-4xl"
          >
            Available Fish Catalog
          </h2>
          <p className="mt-1 text-sm text-emerald-100/85">
            Browse by family and message directly on WhatsApp to confirm live availability.
          </p>
        </div>

        {/* Family / Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Fish categories"
          className="flex flex-wrap items-center gap-2"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const count =
              category.id === 'all'
                ? CATALOG_ITEMS.length
                : categoryCounts[category.id] || 0;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-emerald-300 bg-emerald-400/20 text-emerald-100 shadow-[0_0_20px_rgba(52,211,153,0.18)]'
                    : 'border-emerald-200/20 bg-[#061c18]/80 text-emerald-100/75 hover:border-emerald-300/40 hover:text-emerald-100'
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? 'text-emerald-300' : 'text-emerald-200/55'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((fish) => (
          <article
            key={fish.id}
            className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-emerald-300/35"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
                  {fish.categoryLabel}
                </span>
                <span className="text-sm font-bold text-emerald-300">
                  {fish.formattedPrice}{' '}
                  <span className="text-xs font-normal text-emerald-100/80">
                    {fish.unit}
                  </span>
                </span>
              </div>

              <div className="my-4 aspect-[4/3] overflow-hidden rounded-xl border border-emerald-200/15 bg-[#051a17]">
                <FishPhoto
                  image={fish.imageAsset}
                  name={fish.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="font-display text-2xl leading-snug font-semibold text-emerald-50">
                {fish.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
                {fish.note}
              </p>
            </div>

            <a
              href={buildCatalogWhatsAppUrl(fish)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366]/15 px-4 py-2.5 text-xs font-semibold text-emerald-200 ring-1 ring-[#25D366]/40 transition-all hover:bg-[#25D366] hover:text-[#032111]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>
                Enquire on WhatsApp ({fish.formattedPrice} {fish.unit})
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
