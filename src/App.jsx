import { ExternalLink, MapPin, MessageCircle, Phone, Sparkles, Truck } from 'lucide-react';
import UnderwaterCanvas from './components/UnderwaterCanvas';
import {
  DISPLAY_PHONE,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_SHORT_URL,
  OFFERINGS,
  buildWhatsAppUrl,
} from './data/catalog';

const CURRENT_YEAR = new Date().getFullYear();

export function App() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hi AquaBreeds Bengaluru! I saw your Coming Soon page and would like to enquire about fishes, shrimps, plants, ready aquariums, or natural fish food.'
  );

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#04100e] text-[#eef5f0]">
      {/* Subtle Living Underwater Backdrop */}
      <UnderwaterCanvas />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(20,184,166,0.1),_transparent_55%)]" />

      {/* Main Single-Screen Split Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center px-5 py-10 sm:px-8 lg:py-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Coming Soon Hero & WhatsApp CTA */}
          <div className="lg:col-span-7">
            {/* Brand Header */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-400/15 text-emerald-300 shadow-inner">
                <svg viewBox="0 0 32 32" className="h-5.5 w-5.5" fill="none">
                  <path
                    d="M5 21C9 15 14 10 16 6C18 10 23 15 27 21C22 25 10 25 5 21Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 11V24M16 18C13.5 16 11.5 15.5 10 16M16 16C18.5 14 20.5 13.5 22 14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span className="font-display text-2xl font-semibold tracking-wide text-emerald-50">
                AquaBreeds
              </span>
              <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Coming Soon
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="mt-7 font-display text-5xl leading-[1.03] font-semibold tracking-tight text-emerald-50 sm:text-6xl">
              Living Underwater Art,{' '}
              <span className="italic text-emerald-300">Arriving Soon</span>.
            </h1>

            {/* Concise Offerings Summary */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-100/75 sm:text-[17px]">
              Bengaluru&apos;s boutique destination for healthy{' '}
              <span className="text-emerald-100">
                aquarium fishes, dwarf shrimps, live aquatic plants, ready-to-keep aquariums
              </span>{' '}
              and <span className="text-emerald-100">natural fish food</span>.
            </p>

            {/* Subtle Offerings Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {OFFERINGS.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-emerald-200/15 bg-white/[0.04] px-3 py-1 text-xs text-emerald-100/80"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Bangalore 1-Day Delivery Highlight */}
            <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/[0.07] px-4 py-2.5 text-xs font-medium text-amber-100/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-300" />
                Bangalore Only
              </span>
              <span className="text-amber-200/35">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-emerald-300" />
                1-Day (Same-Day) Live Delivery
              </span>
              <span className="text-amber-200/35">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                WhatsApp Orders Open
              </span>
            </div>

            {/* Primary WhatsApp & Call Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#032111] shadow-[0_0_32px_rgba(37,211,102,0.35)] transition-all hover:scale-[1.02] hover:bg-[#2fe273]"
              >
                <MessageCircle className="h-4.5 w-4.5 fill-current" />
                <span>Contact on WhatsApp</span>
              </a>

              <a
                href="tel:+917411062397"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-emerald-100 transition-colors hover:border-emerald-300/45 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-emerald-300" />
                <span>{DISPLAY_PHONE}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Compact Google Maps Card */}
          <div className="lg:col-span-5">
            <div className="glass-panel overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between gap-2 border-b border-emerald-200/10 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-emerald-300" />
                  <span className="text-sm font-semibold text-emerald-50">
                    Bengaluru Location
                  </span>
                </div>
                <a
                  href={GOOGLE_MAPS_SHORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/20"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="h-[270px] w-full bg-[#061815] sm:h-[300px]">
                <iframe
                  title="AquaBreeds Bengaluru on Google Maps"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="flex items-center justify-between border-t border-emerald-200/10 bg-[#04100e]/60 px-5 py-3 text-xs text-emerald-100/70">
                <span>Same-day dispatch across Bangalore</span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  Chat now →
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Bottom Line */}
      <footer className="relative z-10 mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-5 pb-6 text-[11px] text-emerald-100/45 sm:px-8">
        <span>© {CURRENT_YEAR} AquaBreeds Bengaluru</span>
        <span>Bangalore Only • 1-Day Delivery • {DISPLAY_PHONE}</span>
      </footer>
    </div>
  );
}

export default App;
