import logoAvif from '../assets/logo.avif';
import logoFallback from '../assets/logo-256.jpg';

export default function Header({ onNavigate }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <a
        href="/"
        onClick={(e) => {
          if (!onNavigate) return;
          e.preventDefault();
          onNavigate('/');
        }}
        className="flex items-center gap-3.5 transition-opacity hover:opacity-90"
      >
        <picture className="shrink-0">
          <source srcSet={logoAvif} type="image/avif" />
          <img
            src={logoFallback}
            alt="AquaBreeds Bengaluru logo"
            width="80"
            height="80"
            decoding="async"
            className="h-16 w-16 rounded-full bg-black object-cover ring-1 ring-emerald-300/25 shadow-[0_0_26px_rgba(16,185,129,0.28)] sm:h-20 sm:w-20"
          />
        </picture>
        <span className="font-display text-2xl font-semibold tracking-wide text-emerald-50 sm:text-3xl">
          AquaBreeds
        </span>
      </a>

      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-[#07211c]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-emerald-200 uppercase backdrop-blur-md">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        Site Under Development • WhatsApp Orders Open
      </span>
    </header>
  );
}
