import { ArrowRight } from 'lucide-react';
import { SPECIES, getLowestPrice } from '../data/catalog';
import FishPhoto from './FishPhoto';

export default function SpeciesSection({ onNavigate }) {
  return (
    <section aria-labelledby="species-heading" className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="species-heading"
            className="font-display text-3xl font-semibold text-emerald-50 sm:text-4xl"
          >
            Species Available
          </h2>
          <p className="mt-1 text-sm text-emerald-100/85">
            Select a species to view pack options (1 fish, 1 pair, 3 pairs) and enquire on WhatsApp.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {SPECIES.map((fish) => {
          const startingPrice = getLowestPrice(fish);
          const fishPath = `/fish/${fish.slug}`;

          return (
            <article
              key={fish.id}
              className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-emerald-300/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
                    {fish.tag}
                  </span>
                  {startingPrice !== null && (
                    <span className="text-xs font-semibold text-emerald-300">
                      From ₹{startingPrice}
                    </span>
                  )}
                </div>

                <a
                  href={fishPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(fishPath);
                  }}
                  aria-label={`View ${fish.name} packs and pricing`}
                  className="my-4 block aspect-[4/3] overflow-hidden rounded-xl border border-emerald-200/15 bg-[#051a17] transition-colors hover:border-emerald-300/35"
                >
                  <FishPhoto
                    image={fish.image}
                    name={fish.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </a>

                <h3 className="font-display text-2xl font-semibold text-emerald-50">
                  <a
                    href={fishPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(fishPath);
                    }}
                    className="hover:text-emerald-200"
                  >
                    {fish.name}
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
                  {fish.summary}
                </p>
              </div>

              <a
                href={fishPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(fishPath);
                }}
                className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-300/45 hover:bg-emerald-400/20 hover:text-emerald-100"
              >
                <span>View Options &amp; Enquire</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
