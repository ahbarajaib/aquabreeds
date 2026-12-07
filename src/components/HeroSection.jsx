import { ArrowDown, Phone } from 'lucide-react';
import { DISPLAY_PHONE } from '../data/siteConfig';
import { WhatsAppIcon } from './Icons';

export default function HeroSection({ whatsappUrl }) {
  return (
    <section className="relative mx-auto mt-12 max-w-3xl py-4 text-center lg:mt-16 lg:py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(4,16,14,0.75)_0%,transparent_75%)]"
      />

      <h1 className="font-display text-5xl leading-[1.03] font-semibold tracking-tight text-emerald-50 sm:text-6xl lg:text-[64px]">
        Home-Bred Freshwater Fishes,{' '}
        <span className="italic text-emerald-300">Raised with Care</span>.
      </h1>

      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-emerald-50/90 sm:text-[17px]">
        Selectively bred freshwater aquarium fishes raised in Bengaluru—backed by a{' '}
        <span className="font-semibold text-emerald-200">
          1-day free replacement or refund
        </span>{' '}
        guarantee.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#032111] shadow-[0_0_32px_rgba(37,211,102,0.35)] transition-all hover:scale-[1.02] hover:bg-[#2fe273] sm:w-auto"
        >
          <WhatsAppIcon className="h-4.5 w-4.5" />
          <span>Contact on WhatsApp</span>
        </a>

        <div className="grid grid-cols-2 gap-3 sm:contents">
          <a
            href="tel:+917411062397"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-200/30 bg-[#051815]/95 px-4 py-3.5 text-xs font-semibold text-emerald-50 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors hover:border-emerald-300/55 hover:bg-[#0b2b25] sm:px-5 sm:text-sm"
          >
            <Phone className="h-4 w-4 shrink-0 text-emerald-300" />
            <span className="select-text whitespace-nowrap">{DISPLAY_PHONE}</span>
          </a>

          <a
            href="#catalog"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-4 py-3.5 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-300/45 hover:bg-emerald-400/20 hover:text-emerald-100 sm:px-5 sm:text-sm"
          >
            <span>Browse Catalog</span>
            <ArrowDown className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
