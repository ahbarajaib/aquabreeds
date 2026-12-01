import { ArrowUpRight, Check, Fish, Leaf, Sparkles, Utensils, Waves } from 'lucide-react';
import { CATALOG_CATEGORIES, buildWhatsAppUrl } from '../data/catalog';

const CATEGORY_ICONS = {
  fishes: Fish,
  shrimps: Waves,
  plants: Leaf,
  'ready-tanks': Sparkles,
  'natural-food': Utensils,
};

export default function CatalogSection() {
  return (
    <section id="collection" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-300 uppercase">
            Launching Full Online Store Soon
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-emerald-50 sm:text-5xl">
            Curated Living Ecosystems
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-emerald-100/70 sm:text-base">
          While our full web storefront is blooming, every category below is available for{' '}
          <span className="font-semibold text-emerald-200">direct WhatsApp booking</span> with
          same-day delivery across Bangalore.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CATALOG_CATEGORIES.map((item, idx) => {
          const Icon = CATEGORY_ICONS[item.id] || Sparkles;
          const isWide = idx === 3;
          return (
            <article
              key={item.id}
              className={`glass-panel group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/35 ${
                isWide ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Soft Hover Gradient */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-40 transition-opacity duration-300 group-hover:opacity-80`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide ${item.badgeColor}`}
                  >
                    {item.tag}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-200">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-emerald-50 sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/70">{item.subtitle}</p>

                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-xs text-emerald-50/85 sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-7 border-t border-emerald-200/10 pt-4">
                <a
                  href={buildWhatsAppUrl(item.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
                >
                  <span>Order / Check Stock on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
