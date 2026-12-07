import logoImg from '../assets/logo-256.png';
import { INSTAGRAM_URL, PICKUP_AREA } from '../data/siteConfig';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ whatsappUrl }) {
  return (
    <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 border-t border-emerald-200/15 px-4 py-6 text-xs text-emerald-100/75 sm:flex-row sm:items-center sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-center gap-3">
        <img
          src={logoImg}
          alt="AquaBreeds"
          width="32"
          height="32"
          loading="lazy"
          decoding="async"
          className="h-8 w-8 shrink-0 object-contain"
        />
        <div>
          <p className="font-semibold text-[#FAF6EE]">
            Aqua<span className="text-[#34F5B5]">Breeds</span>{' '}
            <span className="font-normal text-emerald-100/70">• Plants • Fish • Nature</span>
          </p>
          <p className="text-[11px] text-emerald-100/70">
            © {CURRENT_YEAR} AquaBreeds Bengaluru •{' '}
            <span className="select-text">{PICKUP_AREA}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 py-1.5 text-emerald-200 hover:text-emerald-100"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
          <span>Instagram</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 py-1.5 text-emerald-200 hover:text-emerald-100"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </footer>
  );
}
