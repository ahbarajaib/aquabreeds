import FishDefs from './FishDefs';

/**
 * Dark-mode aquarium showcase and per-species vector cards adapted from
 * aquarium_molly_guppy_celestial_pearl_danio.svg.
 */
export function AquariumScene() {
  return (
    <svg
      viewBox="20 20 640 390"
      role="img"
      aria-label="Illustration of AquaBreeds Bengaluru freshwater tank with Platinum Balloon Mollies, Fancy Guppies, and Celestial Pearl Danios"
      className="h-auto w-full"
    >
      <FishDefs idPrefix="scene" />
      <defs>
        <linearGradient id="water-surface-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Deep emerald water gradient layers */}
      <rect x="20" y="20" width="640" height="390" fill="#0d3530" />
      <rect x="20" y="130" width="640" height="150" fill="#092925" opacity="0.85" />
      <rect x="20" y="250" width="640" height="160" fill="#061e1b" opacity="0.9" />
      <rect x="20" y="20" width="640" height="34" fill="url(#water-surface-sheen)" />

      {/* Subtle volumetric light shafts */}
      <polygon points="120,20 170,20 90,360 40,360" fill="#6EE7B7" opacity="0.08" />
      <polygon points="330,20 400,20 330,360 260,360" fill="#5EEAD4" opacity="0.07" />
      <polygon points="540,20 590,20 520,360 470,360" fill="#6EE7B7" opacity="0.08" />

      {/* Natural sand substrate & pebbles */}
      <path
        d="M20 350 C120 340 220 356 330 348 C440 340 560 354 660 346 L660 398 Q660 410 648 410 L32 410 Q20 410 20 398Z"
        fill="#705F45"
      />
      <circle cx="70" cy="372" r="5" fill="#584934" />
      <circle cx="130" cy="388" r="6" fill="#8C7759" />
      <circle cx="210" cy="376" r="4" fill="#584934" />
      <circle cx="290" cy="392" r="6" fill="#66553E" />
      <circle cx="380" cy="378" r="5" fill="#8C7759" />
      <circle cx="560" cy="384" r="6" fill="#584934" />
      <circle cx="620" cy="372" r="4" fill="#8C7759" />

      {/* Aquarium stone */}
      <path
        d="M440 356 C440 334 470 326 500 332 C526 336 536 352 532 362 C500 372 460 372 440 356Z"
        fill="#39494D"
        stroke="#4F6368"
        strokeWidth="1"
      />

      {/* Aquatic stems */}
      <path d="M52 356 C46 320 66 300 54 262" fill="none" stroke="#2F855A" strokeWidth="7" strokeLinecap="round" />
      <path d="M72 358 C80 326 62 304 76 276" fill="none" stroke="#48BB78" strokeWidth="6" strokeLinecap="round" />
      <path d="M92 360 C90 336 104 324 98 302" fill="none" stroke="#2F855A" strokeWidth="5" strokeLinecap="round" />
      <path d="M612 356 C620 320 600 292 614 252" fill="none" stroke="#2F855A" strokeWidth="7" strokeLinecap="round" />
      <path d="M632 358 C628 330 642 310 630 280" fill="none" stroke="#48BB78" strokeWidth="6" strokeLinecap="round" />
      <path d="M590 360 C584 336 598 322 590 300" fill="none" stroke="#48BB78" strokeWidth="5" strokeLinecap="round" />
      <path d="M360 358 C352 338 372 330 364 310" fill="none" stroke="#2F855A" strokeWidth="5" strokeLinecap="round" />
      <path d="M380 358 C388 340 374 326 384 314" fill="none" stroke="#48BB78" strokeWidth="5" strokeLinecap="round" />

      {/* Celestial Pearl Danios */}
      <use href="#scene-cpd" transform="translate(120 320)" />
      <use href="#scene-cpd" transform="translate(420 140) scale(-1 1)" />
      <use href="#scene-cpd" transform="translate(230 270)" />
      <use href="#scene-cpd" transform="translate(520 175)" />

      {/* Fancy Guppies */}
      <use href="#scene-guppy" transform="translate(300 90)" />
      <use href="#scene-guppy" transform="translate(130 235)" />
      <use href="#scene-guppy" transform="translate(330 300) scale(-1 1)" />
      <use href="#scene-guppy" transform="translate(600 210) scale(-1 1)" />
      <use href="#scene-guppy" transform="translate(240 190) scale(-1 1)" />

      {/* Platinum Balloon Mollies */}
      <use href="#scene-molly" transform="translate(160 140) scale(1.1)" />
      <use href="#scene-molly" transform="translate(430 230) scale(-1 1)" />
      <use href="#scene-molly" transform="translate(560 120) scale(0.9)" />

      {/* Oxygen bubbles */}
      <circle cx="196" cy="108" r="3" fill="none" stroke="#A7F3D0" strokeWidth="1" opacity="0.65" />
      <circle cx="202" cy="92" r="2" fill="none" stroke="#A7F3D0" strokeWidth="1" opacity="0.65" />
      <circle cx="470" cy="90" r="4" fill="none" stroke="#A7F3D0" strokeWidth="1" opacity="0.65" />
      <circle cx="476" cy="68" r="2.5" fill="none" stroke="#A7F3D0" strokeWidth="1" opacity="0.65" />
      <circle cx="64" cy="200" r="3" fill="none" stroke="#A7F3D0" strokeWidth="1" opacity="0.65" />
      <circle cx="620" cy="160" r="3" fill="none" stroke="#A7F3D0" strokeWidth="1" opacity="0.65" />
      <circle cx="400" cy="300" r="2.5" fill="none" stroke="#A7F3D0" strokeWidth="1" opacity="0.65" />
    </svg>
  );
}

export function SpeciesVector({ species }) {
  const idPrefix = `card-${species}`;
  return (
    <svg
      viewBox="-76 -36 120 74"
      role="img"
      aria-label={species}
      className="h-24 w-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.06]"
    >
      <FishDefs idPrefix={idPrefix} />
      {species === 'molly' && (
        <use href={`#${idPrefix}-molly`} transform="translate(-8 0) scale(0.95)" />
      )}
      {species === 'guppy' && (
        <use href={`#${idPrefix}-guppy`} transform="translate(8 2) scale(0.98)" />
      )}
      {species === 'cpd' && (
        <use href={`#${idPrefix}-cpd`} transform="translate(-10 0) scale(1.42)" />
      )}
    </svg>
  );
}
