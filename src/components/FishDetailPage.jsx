import { ArrowLeft, ArrowRight, Check, MapPin, MessageCircle, Phone, ShieldCheck, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DISPLAY_PHONE,
  SPECIES,
  buildFishOrderMessage,
  buildWhatsAppUrl,
  getFishBySlug,
  getLowestPrice,
} from '../data/catalog';
import FishPhoto from './FishPhoto';

export default function FishDetailPage({ slug, onNavigate }) {
  const fish = getFishBySlug(slug);
  const [selectedPackId, setSelectedPackId] = useState(fish?.packs?.[0]?.id ?? null);

  useEffect(() => {
    if (fish) {
      document.title = `${fish.name} — AquaBreeds Bengaluru`;
    } else {
      document.title = 'Species Not Found — AquaBreeds Bengaluru';
    }
    return () => {
      document.title =
        'AquaBreeds Bengaluru — Platinum Balloon Mollies, Fancy Guppies & Celestial Pearl Danios';
    };
  }, [fish]);

  if (!fish) {
    return (
      <section className="glass-panel mt-10 rounded-3xl p-8 text-center">
        <h1 className="font-display text-3xl font-semibold text-emerald-50">
          Fish not found
        </h1>
        <p className="mt-2 text-sm text-emerald-100/85">
          This species page may have moved or been updated.
        </p>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#032111]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </a>
      </section>
    );
  }

  const selectedPack =
    fish.packs.find((pack) => pack.id === selectedPackId) ?? fish.packs[0];
  const hasAnyPrice = fish.packs.some(
    (pack) => typeof pack.price === 'number' && pack.price > 0
  );
  const selectedHasPrice =
    typeof selectedPack?.price === 'number' && selectedPack.price > 0;
  const orderMessage = buildFishOrderMessage(fish, selectedPack);
  const whatsappOrderUrl = buildWhatsAppUrl(orderMessage);
  const otherSpecies = SPECIES.filter((item) => item.slug !== fish.slug);

  return (
    <div className="mt-8 space-y-10">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-[#07211c]/85 px-4 py-2 text-xs font-semibold text-emerald-100 transition-colors hover:border-emerald-300/45 hover:bg-[#0b2b25]"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-emerald-300" />
        <span>All Fishes</span>
      </a>

      <section className="glass-panel overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                {fish.tag}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  fish.inStock
                    ? 'border border-emerald-400/30 bg-emerald-400/15 text-emerald-200'
                    : 'border border-amber-300/30 bg-amber-400/10 text-amber-200'
                }`}
              >
                {fish.inStock ? 'In Stock' : 'Message for Next Batch'}
              </span>
            </div>

            <div className="mt-4 aspect-[4/3] overflow-hidden rounded-2xl border border-emerald-200/15 bg-[#051a17]">
              <FishPhoto
                image={fish.image}
                name={fish.name}
                priority
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-emerald-200/15 bg-[#04100e]/65 p-4 text-xs text-emerald-100/85">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>Same-day Rapido / Porter across Bengaluru (Free above ₹2,500)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-amber-300" />
                <span>
                  Pickup at <span className="select-text">Jayanagar 1st Block</span> by prior call
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>1-day window for a free replacement or refund</span>
              </div>
            </div>
          </div>

          {/* Right: Title, Packs & WhatsApp Order */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-semibold text-emerald-50 sm:text-5xl">
              {fish.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-emerald-50/90">
              {fish.details || fish.summary}
            </p>

            {/* Pack Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                  Choose Pack Size
                </span>
                <span className="text-[11px] text-emerald-100/70">
                  {hasAnyPrice ? 'Prices shown in INR' : 'Enquire on WhatsApp for pricing'}
                </span>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {fish.packs.map((pack) => {
                  const isSelected = pack.id === selectedPack?.id;
                  const packHasPrice = typeof pack.price === 'number' && pack.price > 0;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setSelectedPackId(pack.id)}
                      className={`relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-emerald-400 bg-emerald-400/15 shadow-[0_0_24px_rgba(52,211,153,0.18)]'
                          : 'border-emerald-200/15 bg-[#051a17]/75 hover:border-emerald-300/40'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-emerald-50">
                          {pack.label}
                        </span>
                        {isSelected && (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400 text-[#032111]">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                        )}
                      </div>

                      {packHasPrice ? (
                        <span className="mt-2 font-display text-3xl font-semibold text-emerald-300">
                          ₹{pack.price}
                        </span>
                      ) : (
                        <span className="mt-2 text-xs font-medium text-emerald-200/80">
                          Message for price
                        </span>
                      )}

                      {pack.badge && (
                        <span className="mt-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                          {pack.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prefilled WhatsApp Preview */}
            <div className="mt-5 rounded-xl border border-emerald-200/15 bg-[#04100e]/70 px-4 py-3">
              <span className="text-[11px] font-semibold tracking-wide text-emerald-300 uppercase">
                Prefilled WhatsApp Message
              </span>
              <p className="mt-1 select-text text-xs leading-relaxed text-emerald-100/85">
                &ldquo;{orderMessage}&rdquo;
              </p>
            </div>

            {/* Primary Order Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#032111] shadow-[0_0_32px_rgba(37,211,102,0.35)] transition-all hover:scale-[1.02] hover:bg-[#2fe273]"
              >
                <MessageCircle className="h-4.5 w-4.5 fill-current" />
                <span>
                  {selectedHasPrice
                    ? `Order ${selectedPack?.label} on WhatsApp — ₹${selectedPack?.price}`
                    : `Enquire for ${selectedPack?.label} on WhatsApp`}
                </span>
              </a>

              <a
                href="tel:+917411062397"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-[#051815]/95 px-5 py-3.5 text-sm font-semibold text-emerald-50 transition-colors hover:border-emerald-300/55 hover:bg-[#0b2b25]"
              >
                <Phone className="h-4 w-4 text-emerald-300" />
                <span className="select-text">{DISPLAY_PHONE}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Other Species */}
      {otherSpecies.length > 0 && (
        <section aria-label="Other species available">
          <h2 className="font-display text-2xl font-semibold text-emerald-50 sm:text-3xl">
            Other Species Available
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {otherSpecies.map((other) => {
              const startingPrice = getLowestPrice(other);
              return (
                <a
                  key={other.id}
                  href={`/fish/${other.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/fish/${other.slug}`);
                  }}
                  className="glass-panel group flex items-center justify-between gap-4 rounded-2xl p-4 transition-colors hover:border-emerald-300/40"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-emerald-200/15 bg-[#051a17]">
                      <FishPhoto
                        image={other.image}
                        name={other.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-emerald-50">
                        {other.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-emerald-300">
                        {startingPrice !== null ? `From ₹${startingPrice}` : other.tag}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-emerald-300 transition-transform group-hover:translate-x-1" />
                </a>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
