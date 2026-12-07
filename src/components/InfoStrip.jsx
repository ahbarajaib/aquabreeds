import { MapPin, ShieldCheck, Truck } from 'lucide-react';

export default function InfoStrip() {
  return (
    <section
      aria-label="Delivery and guarantee summary"
      className="glass-panel mt-10 grid grid-cols-1 divide-y divide-emerald-200/15 rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      <div className="flex items-start gap-2.5 px-4 py-4 lg:px-5">
        <Truck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-300" />
        <div>
          <p className="text-sm font-semibold text-emerald-50">
            Free Delivery Above ₹2,500
          </p>
          <p className="mt-0.5 text-[12px] leading-snug text-emerald-100/80">
            Same-day Rapido or Porter across Bengaluru
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5 px-4 py-4 lg:px-5">
        <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-300" />
        <div>
          <p className="text-sm font-semibold text-emerald-50 select-text">
            Jayanagar 1st Block
          </p>
          <p className="mt-0.5 text-[12px] leading-snug text-emerald-100/80">
            Visits &amp; pickups by prior call or WhatsApp
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5 px-4 py-4 lg:px-5">
        <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-300" />
        <div>
          <p className="text-sm font-semibold text-emerald-50">Guaranteed Healthy Stock</p>
          <p className="mt-0.5 text-[12px] leading-snug text-emerald-100/80">
            1-day window for a free replacement or refund
          </p>
        </div>
      </div>
    </section>
  );
}
