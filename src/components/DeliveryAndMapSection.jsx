import { ExternalLink, MapPin, MessageCircle, Phone, ShieldCheck, Truck } from 'lucide-react';
import {
  DISPLAY_PHONE,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_SHORT_URL,
  buildWhatsAppUrl,
} from '../data/catalog';

export default function DeliveryAndMapSection() {
  const deliveryChatUrl = buildWhatsAppUrl(
    'Hi Aquascape Bengaluru! Can you confirm same-day (1-day) delivery availability to my location in Bangalore?'
  );

  return (
    <section id="delivery-map" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Info: Bangalore 1-Day Delivery + Contact */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-300 uppercase">
              <Truck className="h-3.5 w-3.5" />
              Bangalore Only • 1-Day Delivery
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-emerald-50 sm:text-4xl">
              Same-Day Doorstep Arrival Across Bengaluru
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/75 sm:text-base">
              Healthy aquatic life should never spend days in transit. We deliver exclusively within{' '}
              <span className="font-semibold text-emerald-200">Bangalore</span> on the very same
              day — oxygen-packed, stress-free, and temperature-protected.
            </p>
          </div>

          <div className="space-y-3.5">
            <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-emerald-50">
                  100% Live Arrival Care
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100/70">
                  Pure medical oxygen packing for fishes & shrimps, moist breather wraps for plants,
                  and careful hand-delivery for ready-to-keep aquariums.
                </p>
              </div>
            </div>

            <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-300/15 text-amber-200">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-emerald-50">
                  Aquascape Studio Location
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100/70">
                  Near Raja Prakruthi Apartments, Central-South Bengaluru (12.9431° N, 77.5883° E).
                  Pickup & same-day local dispatch available by appointment.
                </p>
              </div>
            </div>
          </div>

          {/* Direct Action Buttons */}
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={deliveryChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-[#041914] transition-all hover:bg-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Order</span>
            </a>

            <a
              href="tel:+917411062397"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-300/25 bg-white/5 px-4 py-3 text-sm font-semibold text-emerald-100 transition-all hover:border-emerald-300/50 hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-emerald-300" />
              <span>{DISPLAY_PHONE}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Live Interactive Google Maps Embed */}
        <div className="glass-panel flex flex-col overflow-hidden rounded-3xl lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-200/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="text-sm font-semibold text-emerald-50">
                Aquascape Bengaluru — Google Maps
              </span>
            </div>
            <a
              href={GOOGLE_MAPS_SHORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/20"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="relative min-h-[340px] flex-1 bg-[#061815]">
            <iframe
              title="Aquascape Bengaluru Location on Google Maps"
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
