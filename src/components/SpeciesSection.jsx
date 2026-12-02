import { ArrowRight } from 'lucide-react';
import { SPECIES, buildWhatsAppUrl } from '../data/catalog';
import { SpeciesVector } from './AquariumShowcase';

export default function SpeciesSection() {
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
            Raised in small batches—message us on WhatsApp for real tank videos and pricing.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {SPECIES.map((fish) => (
          <article
            key={fish.id}
            className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-emerald-300/35"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
                  {fish.tag}
                </span>
              </div>

              <div className="my-4 flex items-center justify-center rounded-xl border border-emerald-200/15 bg-[radial-gradient(circle_at_50%_40%,rgba(52,211,153,0.12),rgba(5,26,23,0.92))] px-4 py-3">
                <SpeciesVector species={fish.id} />
              </div>

              <h3 className="font-display text-2xl font-semibold text-emerald-50">
                {fish.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
                {fish.summary}
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(fish.inquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-300/45 hover:bg-emerald-400/20 hover:text-emerald-100"
            >
              <span>Enquire on WhatsApp</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
