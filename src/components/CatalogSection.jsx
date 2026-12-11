import { useState } from 'react';
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  buildCatalogWhatsAppUrl,
} from '../data/catalogLoader';
import FishPhoto from './FishPhoto';
import { FishSilhouetteIcon, WhatsAppIcon } from './Icons';

export default function CatalogSection({ whatsappUrl }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categoryCounts = CATALOG_ITEMS.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const visibleItems =
    activeCategory === 'all'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  const remainder = visibleItems.length % 3;
  const remainingSlots =
    activeCategory === 'all' && remainder !== 0 ? 3 - remainder : 0;
  const showFillerCard = remainingSlots > 0;

  return (
    <section id="catalog" aria-labelledby="catalog-heading" className="mt-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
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

        {/* Family / Category Filter Pills (Single-row horizontal swipe on mobile) */}
        <div
          role="tablist"
          aria-label="Fish categories"
          className="no-scrollbar -mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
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
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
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
      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {visibleItems.map((fish) => (
          <article
            key={fish.id}
            className="glass-panel group flex flex-col justify-between rounded-2xl p-4 transition-colors hover:border-emerald-300/35 sm:p-5"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-emerald-200/15 bg-[#051a17] sm:aspect-[4/3]">
                <FishPhoto
                  image={fish.imageAsset}
                  name={fish.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full border border-emerald-200/20 bg-[#04100e]/80 px-2.5 py-0.5 text-[11px] font-medium text-emerald-100 backdrop-blur-md">
                  {fish.categoryLabel}
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-2xl leading-snug font-semibold text-emerald-50 sm:mt-4">
                {fish.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/85 sm:mt-2">
                {fish.note}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-emerald-200/15 pt-3.5 sm:mt-5 sm:pt-4">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold tracking-tight text-emerald-300">
                    {fish.formattedPrice}
                  </span>
                  <span className="text-xs font-medium text-emerald-100/80">
                    {fish.unit}
                  </span>
                </div>

                {fish.count > 0 && (
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-emerald-200/80">
                    <span className="inline-flex items-center gap-0.5 text-emerald-300">
                      {Array.from({ length: fish.count }, (_, idx) => (
                        <FishSilhouetteIcon key={idx} className="h-2.5 w-3.5" />
                      ))}
                    </span>
                    <span>{fish.count === 1 ? '1 fish' : `${fish.count} fish`}</span>
                  </div>
                )}
              </div>

              <a
                href={buildCatalogWhatsAppUrl(fish)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${fish.name} on WhatsApp`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366]/15 px-4 py-2 text-xs font-semibold text-emerald-200 ring-1 ring-[#25D366]/45 transition-all hover:bg-[#25D366] hover:text-[#032111]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Enquire</span>
              </a>
            </div>
          </article>
        ))}

        {showFillerCard && (
          <aside
            className={`glass-panel hidden flex-col justify-between rounded-2xl p-6 lg:flex ${
              remainingSlots === 2 ? 'lg:col-span-2' : 'lg:col-span-1'
            }`}
          >
            <div>
              <span className="inline-flex rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-200">
                Live Tank Videos &amp; Custom Quantities
              </span>
              <h3
                className={`mt-4 font-display font-semibold text-emerald-50 ${
                  remainingSlots === 2 ? 'text-3xl' : 'text-2xl leading-snug'
                }`}
              >
                Looking for another species or custom quantity?
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-emerald-100/85">
                I breed small rotating batches in Jayanagar 1st Block—message on WhatsApp for
                current tank videos, mixed community packs, or free delivery on Bengaluru orders
                above ₹2,500.
              </p>

              <ul
                className={`mt-5 grid gap-3 text-xs text-emerald-100/85 ${
                  remainingSlots === 2 ? 'grid-cols-3' : 'grid-cols-1'
                }`}
              >
                <li className="rounded-xl border border-emerald-200/15 bg-[#051a17]/75 px-3.5 py-2.5">
                  <p className="font-semibold text-emerald-200">Tank Videos</p>
                  <p className="mt-0.5 text-emerald-100/75">See your exact batch before dispatch</p>
                </li>
                <li className="rounded-xl border border-emerald-200/15 bg-[#051a17]/75 px-3.5 py-2.5">
                  <p className="font-semibold text-emerald-200">Custom Quantities</p>
                  <p className="mt-0.5 text-emerald-100/75">Ask for singles, groups, or mix packs</p>
                </li>
                {remainingSlots === 2 && (
                  <li className="rounded-xl border border-emerald-200/15 bg-[#051a17]/75 px-3.5 py-2.5">
                    <p className="font-semibold text-emerald-200">Free Above ₹2,500</p>
                    <p className="mt-0.5 text-emerald-100/75">Same-day Rapido / Porter delivery</p>
                  </li>
                )}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-emerald-200/15 pt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-bold text-[#032111] shadow-[0_0_24px_rgba(37,211,102,0.28)] transition-all hover:scale-[1.02] hover:bg-[#2fe273] ${
                  remainingSlots === 1 ? 'w-full' : ''
                }`}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Request Live Tank Videos on WhatsApp</span>
              </a>
              {remainingSlots === 2 && (
                <span className="text-xs text-emerald-100/75">
                  Usually replies within minutes
                </span>
              )}
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
