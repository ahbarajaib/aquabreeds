import { MessageCircle, MapPin } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';

export default function Navbar() {
  const quickChatUrl = buildWhatsAppUrl(
    'Hi Aquascape Bengaluru! I saw your Coming Soon page and would like to enquire about livestock/plants.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-300/10 bg-[#04100e]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand Emblem */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/25 bg-gradient-to-br from-emerald-400/20 to-teal-900/40 shadow-inner transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="h-6 w-6 text-emerald-300" fill="none">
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
          <div>
            <div className="font-display text-xl font-semibold tracking-wide text-emerald-50 sm:text-2xl">
              Aquascape
            </div>
            <div className="flex items-center gap-1 text-[11px] font-medium tracking-widest text-emerald-300/75 uppercase">
              <MapPin className="h-3 w-3" />
              <span>Bengaluru Exclusive</span>
            </div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-emerald-100/75 md:flex">
          <a href="#collection" className="transition-colors hover:text-emerald-300">
            Collection
          </a>
          <a href="#pre-order" className="transition-colors hover:text-emerald-300">
            WhatsApp Order
          </a>
          <a href="#delivery-map" className="transition-colors hover:text-emerald-300">
            1-Day Delivery & Map
          </a>
        </nav>

        {/* Direct WhatsApp CTA */}
        <a
          href={quickChatUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-4 py-2 text-xs font-semibold text-[#041914] shadow-[0_0_24px_rgba(52,211,153,0.3)] transition-all hover:bg-emerald-300 hover:shadow-[0_0_32px_rgba(52,211,153,0.45)] sm:px-5 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </header>
  );
}
