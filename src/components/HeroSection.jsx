import { MapPin, Phone } from 'lucide-react';
import { DISPLAY_PHONE, HERO_TANK_IMAGE } from '../data/siteConfig';
import FishPhoto from './FishPhoto';
import { WhatsAppIcon } from './Icons';

export default function HeroSection({ whatsappUrl }) {
  return (
    <section className="mt-10 grid items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
      <div className="relative lg:col-span-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(4,16,14,0.72)_0%,transparent_75%)]"
        />
        <h1 className="font-display text-5xl leading-[1.03] font-semibold tracking-tight text-emerald-50 sm:text-6xl">
          Home-Bred Freshwater Fishes,{' '}
          <span className="italic text-emerald-300">Raised with Care</span>.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-emerald-50/90 sm:text-[17px]">
          Selectively bred freshwater aquarium fishes raised in Bengaluru—backed by a{' '}
          <span className="font-semibold text-emerald-200">
            1-day free replacement or refund
          </span>{' '}
          guarantee.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#032111] shadow-[0_0_32px_rgba(37,211,102,0.35)] transition-all hover:scale-[1.02] hover:bg-[#2fe273]"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            <span>Contact on WhatsApp</span>
          </a>

          <a
            href="tel:+917411062397"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-[#051815]/95 px-5 py-3.5 text-sm font-semibold text-emerald-50 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors hover:border-emerald-300/55 hover:bg-[#0b2b25]"
          >
            <Phone className="h-4 w-4 text-emerald-300" />
            <span className="select-text">{DISPLAY_PHONE}</span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="glass-panel overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between gap-2 border-b border-emerald-200/15 px-5 py-3.5">
            <span className="text-sm font-semibold text-emerald-50">
              Home Aquarium Setup
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-200">
              <MapPin className="h-3 w-3 text-emerald-300" />
              <span className="select-text">Jayanagar 1st Block</span>
            </span>
          </div>

          <div className="aspect-[2/1] overflow-hidden bg-[#061e1b]">
            <FishPhoto
              image={HERO_TANK_IMAGE}
              name="AquaBreeds planted tank setup"
              priority
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-emerald-200/15 bg-[#04100e]/85 px-5 py-3.5 text-xs text-emerald-50/85">
            <span>Visits &amp; pickups in Jayanagar 1st Block by prior call</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-emerald-300 hover:text-emerald-200"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>Message us →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
