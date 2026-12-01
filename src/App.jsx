import { Clock, MapPin, MessageCircle, Phone, Sparkles, Truck } from 'lucide-react';
import CatalogSection from './components/CatalogSection';
import DeliveryAndMapSection from './components/DeliveryAndMapSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import HeroTankShowcase from './components/HeroTankShowcase';
import Navbar from './components/Navbar';
import UnderwaterCanvas from './components/UnderwaterCanvas';
import WhatsAppOrderCard from './components/WhatsAppOrderCard';
import {
  DISPLAY_PHONE,
  GOOGLE_MAPS_SHORT_URL,
  buildWhatsAppUrl,
} from './data/catalog';

export function App() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hi Aquascape Bengaluru! I saw your Coming Soon page and would like to know what is available for same-day delivery today.'
  );

  return (
    <div id="top" className="relative min-h-screen bg-[#04100e] text-[#eef5f0]">
      {/* Live Subtle Ambient Underwater Canvas */}
      <UnderwaterCanvas />

      {/* Top Gradient Ambient Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[560px] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.16),_rgba(4,16,14,0)_70%)]" />

      <Navbar />

      <main className="relative z-10">
        {/* Hero Coming Soon Section */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-emerald-200 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                <span>Coming Soon</span>
                <span className="text-emerald-300/40">•</span>
                <span className="text-amber-200">Bangalore Exclusive</span>
              </div>

              <h1 className="mt-6 font-display text-5xl leading-[1.04] font-semibold tracking-tight text-emerald-50 sm:text-6xl lg:text-[4.15rem]">
                Living Underwater Art, Delivered{' '}
                <span className="italic text-emerald-300">Same Day</span>.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-emerald-100/75 sm:text-lg">
                Welcome to <strong className="font-semibold text-emerald-50">Aquascape</strong> —
                Bengaluru&apos;s boutique studio for vibrant{' '}
                <span className="text-emerald-200">
                  aquarium fishes, dwarf shrimps, lush aquatic plants, ready-to-keep aquariums
                </span>
                , and <span className="text-emerald-200">100% natural fish food</span>. Our full
                online catalog is launching soon, and WhatsApp ordering is open today.
              </p>

              {/* Key Trust Pills */}
              <div className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-emerald-100/85">
                <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200/15 bg-white/5 px-3.5 py-2">
                  <Truck className="h-4 w-4 text-emerald-300" />
                  <span>1-Day (Same-Day) Bangalore Delivery</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200/15 bg-white/5 px-3.5 py-2">
                  <Clock className="h-4 w-4 text-amber-200" />
                  <span>Full Store Launching Soon</span>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-bold text-[#041914] shadow-[0_0_32px_rgba(52,211,153,0.35)] transition-all hover:scale-[1.02] hover:bg-emerald-300"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>Order / Enquire on WhatsApp</span>
                </a>

                <a
                  href={GOOGLE_MAPS_SHORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-emerald-100 transition-all hover:border-emerald-300/50 hover:bg-white/10"
                >
                  <MapPin className="h-4 w-4 text-emerald-300" />
                  <span>View on Google Maps</span>
                </a>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-emerald-100/60">
                <Phone className="h-3.5 w-3.5 text-emerald-300" />
                <span>Call or WhatsApp directly:</span>
                <a
                  href="tel:+917411062397"
                  className="font-semibold text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-100"
                >
                  {DISPLAY_PHONE}
                </a>
              </div>
            </div>

            {/* Interactive Rimless Tank Preview */}
            <div className="lg:col-span-6">
              <HeroTankShowcase />
            </div>
          </div>
        </section>

        <CatalogSection />
        <WhatsAppOrderCard />
        <DeliveryAndMapSection />
      </main>

      <footer className="relative z-10 border-t border-emerald-200/10 bg-[#030b09]/90 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-emerald-100/60 sm:flex-row sm:px-6">
          <div>
            <span className="font-display text-base font-semibold text-emerald-100">
              Aquascape Bengaluru
            </span>{' '}
            • Exotic Fishes, Shrimps, Plants, Ready Aquariums & Natural Food
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300"
            >
              WhatsApp: {DISPLAY_PHONE}
            </a>
            <a
              href={GOOGLE_MAPS_SHORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300"
            >
              Google Maps
            </a>
            <span>Same-Day Delivery in Bangalore Only</span>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}

export default App;
