import logoImg from '../assets/logo-256.png';
import { LeafIcon } from './Icons';

export default function Header() {
  return (
    <header className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
      <div className="flex items-center gap-3.5 sm:gap-4">
        <img
          src={logoImg}
          alt="AquaBreeds logo"
          width="84"
          height="84"
          decoding="async"
          className="h-16 w-16 shrink-0 object-contain drop-shadow-[0_0_18px_rgba(52,245,181,0.22)] sm:h-20 sm:w-20"
        />

        <div className="flex flex-col items-center">
          <div className="font-display text-3xl leading-none font-semibold tracking-tight sm:text-[38px]">
            <span className="text-[#FAF6EE]">Aqua</span>
            <span className="text-[#34F5B5]">Breeds</span>
          </div>

          <div className="mt-1.5 flex w-full items-center gap-2">
            <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#FAF6EE]/70 to-[#34F5B5]" />
            <LeafIcon className="h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
            <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#FAF6EE]/70 to-[#34F5B5]" />
          </div>

          <p className="mt-1 flex items-center gap-2 text-[9px] font-semibold tracking-[0.22em] text-[#FAF6EE]/90 uppercase sm:text-[10px]">
            <span>Plants</span>
            <span className="text-[#34F5B5]">•</span>
            <span>Fish</span>
            <span className="text-[#34F5B5]">•</span>
            <span>Nature</span>
          </p>
        </div>
      </div>

      <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-emerald-300/30 bg-[#07211c]/85 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-emerald-200 uppercase backdrop-blur-md sm:px-3.5 sm:text-[11px]">
        <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
        Site Under Development • WhatsApp Open
      </span>
    </header>
  );
}
