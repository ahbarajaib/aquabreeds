import { MessageCircle } from 'lucide-react';
import { INSTAGRAM_URL, PICKUP_AREA } from '../data/siteConfig';
import { InstagramIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ whatsappUrl }) {
  return (
    <footer className="relative z-10 mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-emerald-200/15 px-5 py-6 text-xs text-emerald-100/75 sm:px-8">
      <span>
        © {CURRENT_YEAR} AquaBreeds Bengaluru •{' '}
        <span className="select-text">{PICKUP_AREA}</span>
      </span>
      <div className="flex items-center gap-4">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-emerald-200 hover:text-emerald-100"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
          <span>Instagram</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-emerald-200 hover:text-emerald-100"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </footer>
  );
}
