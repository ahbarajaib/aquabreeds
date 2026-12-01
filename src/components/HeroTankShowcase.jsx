import { useState } from 'react';
import { Sparkles, Sun, Moon, Sunset } from 'lucide-react';

const LIGHT_MODES = {
  daylight: {
    label: '6500K Daylight',
    icon: Sun,
    beam: 'from-emerald-200/30 via-teal-300/10 to-transparent',
    water: 'from-[#0b342d]/85 via-[#07241f]/90 to-[#041411]/95',
    glow: 'shadow-[0_0_80px_rgba(52,211,153,0.2)]',
  },
  sunset: {
    label: 'WRGB Bloom',
    icon: Sunset,
    beam: 'from-amber-300/25 via-rose-300/12 to-transparent',
    water: 'from-[#1f2928]/85 via-[#0d2220]/90 to-[#051311]/95',
    glow: 'shadow-[0_0_80px_rgba(251,191,36,0.18)]',
  },
  moonlight: {
    label: 'Moonlight',
    icon: Moon,
    beam: 'from-cyan-300/20 via-sky-400/10 to-transparent',
    water: 'from-[#071d2c]/90 via-[#051822]/92 to-[#030e14]/96',
    glow: 'shadow-[0_0_80px_rgba(56,189,248,0.18)]',
  },
};

/**
 * Interactive rimless planted aquarium diorama preview for the Coming Soon hero.
 */
export default function HeroTankShowcase() {
  const [mode, setMode] = useState('daylight');
  const active = LIGHT_MODES[mode];

  return (
    <div className="relative w-full">
      {/* Overhead ADA-style floating LED fixture */}
      <div className="mx-auto mb-2 flex w-3/4 items-center justify-between rounded-full border border-emerald-200/20 bg-[#0d231f]/90 px-4 py-1.5 shadow-lg">
        <div className="flex items-center gap-2 text-[11px] font-medium tracking-wider text-emerald-200/80 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span>WRGB Studio Rimless Preview</span>
        </div>
        <div className="flex items-center gap-1">
          {Object.entries(LIGHT_MODES).map(([key, cfg]) => {
            const Icon = cfg.icon;
            const selected = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                title={cfg.label}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] transition-all cursor-pointer ${
                  selected
                    ? 'bg-emerald-400/20 text-emerald-200 ring-1 ring-emerald-400/50'
                    : 'text-emerald-100/55 hover:text-emerald-100'
                }`}
              >
                <Icon className="h-3 w-3" />
                <span className="hidden sm:inline">{cfg.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rimless Glass Tank Frame */}
      <div
        className={`relative overflow-hidden rounded-2xl border border-emerald-200/25 bg-gradient-to-b ${active.water} ${active.glow} transition-all duration-700`}
      >
        {/* Top Light Refraction */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${active.beam} transition-all duration-700`}
        />

        {/* Glass reflection edge */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15" />

        {/* Live Aquascape SVG Scene */}
        <svg
          viewBox="0 0 640 400"
          className="relative z-10 h-auto w-full select-none"
          role="img"
          aria-label="Interactive rimless planted aquascape preview with fish, shrimp, driftwood, and aquatic plants"
        >
          <defs>
            <linearGradient id="waterSurface" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#04100e" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26201b" />
              <stop offset="100%" stopColor="#120f0c" />
            </linearGradient>
            <linearGradient id="stoneGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5a655e" />
              <stop offset="55%" stopColor="#353d38" />
              <stop offset="100%" stopColor="#1e2421" />
            </linearGradient>
            <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6b4b33" />
              <stop offset="100%" stopColor="#332216" />
            </linearGradient>
          </defs>

          {/* Subtle Water Surface Ripple */}
          <path
            d="M0 32 Q 160 24, 320 32 T 640 32 L 640 58 L 0 58 Z"
            fill="url(#waterSurface)"
          >
            <animate
              attributeName="d"
              dur="7s"
              repeatCount="indefinite"
              values="
                M0 32 Q 160 24, 320 32 T 640 32 L 640 58 L 0 58 Z;
                M0 34 Q 160 40, 320 30 T 640 34 L 640 58 L 0 58 Z;
                M0 32 Q 160 24, 320 32 T 640 32 L 640 58 L 0 58 Z
              "
            />
          </path>

          {/* Background Stem Plants (Vallisneria & Rotala) */}
          <g opacity="0.72">
            {[75, 92, 112, 134, 495, 518, 540, 565].map((x, idx) => (
              <path
                key={x}
                d={`M${x} 345 Q ${x + (idx % 2 === 0 ? 18 : -16)} 210, ${x + (idx % 2 === 0 ? -8 : 14)} ${95 + (idx % 3) * 24}`}
                stroke={idx % 3 === 1 ? '#fb7185' : '#10b981'}
                strokeWidth={idx % 2 === 0 ? 6 : 4.5}
                strokeLinecap="round"
                fill="none"
              >
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values={`-2 ${x} 345; 2 ${x} 345; -2 ${x} 345`}
                  dur={`${4.5 + (idx % 3)}s`}
                  repeatCount="indefinite"
                />
              </path>
            ))}
          </g>

          {/* Dragon Stone & Seiryu Rock Formation */}
          <polygon points="155,345 215,215 275,245 305,345" fill="url(#stoneGrad)" />
          <polygon points="245,345 288,248 345,275 370,345" fill="#2b332e" />
          <polygon points="395,345 445,232 500,260 520,345" fill="url(#stoneGrad)" />

          {/* Branching Spider Driftwood */}
          <path
            d="M190 330 C 235 280, 290 250, 355 215 C 395 192, 435 162, 468 125"
            stroke="url(#woodGrad)"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M270 268 C 295 220, 310 175, 295 135"
            stroke="url(#woodGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M342 222 C 380 228, 425 220, 465 198"
            stroke="url(#woodGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />

          {/* Epiphyte Anubias & Bucephalandra tufts on wood */}
          <g fill="#34d399">
            <ellipse cx="268" cy="252" rx="14" ry="8" transform="rotate(-22 268 252)" />
            <ellipse cx="284" cy="245" rx="12" ry="7" transform="rotate(14 284 245)" fill="#059669" />
            <ellipse cx="352" cy="212" rx="15" ry="8" transform="rotate(-12 352 212)" />
            <ellipse cx="366" cy="219" rx="11" ry="6" transform="rotate(24 366 219)" fill="#10b981" />
          </g>

          {/* Aquasoil Substrate & Monte Carlo Carpet */}
          <path
            d="M0 340 Q 160 322, 320 335 T 640 332 L 640 400 L 0 400 Z"
            fill="url(#soilGrad)"
          />
          <path
            d="M0 340 Q 160 322, 320 335 T 640 332 L 640 348 Q 480 344, 320 350 T 0 352 Z"
            fill="#10b981"
            opacity="0.82"
          />

          {/* Schooling Cardinal Tetras */}
          {[
            { y: 145, delay: '0s', dur: '14s', scale: 1 },
            { y: 162, delay: '-4s', dur: '16s', scale: 0.9 },
            { y: 178, delay: '-9s', dur: '15s', scale: 0.95 },
            { y: 132, delay: '-7s', dur: '18s', scale: 0.85 },
          ].map((fish, idx) => (
            <g key={idx} transform={`scale(${fish.scale})`}>
              <g>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  from={`-60 ${fish.y}`}
                  to={`700 ${fish.y - 14}`}
                  dur={fish.dur}
                  begin={fish.delay}
                  repeatCount="indefinite"
                />
                {/* Neon blue stripe + cardinal red belly */}
                <path d="M0 0 Q 12 -7, 24 0 Q 12 7, 0 0 Z" fill="#06b6d4" />
                <path d="M3 1 Q 12 6, 21 1 L 4 1 Z" fill="#f43f5e" />
                <polygon points="0,0 -7,-5 -5,0 -7,5" fill="#67e8f9" opacity="0.85" />
                <circle cx="19" cy="-1" r="1.4" fill="#ffffff" />
              </g>
            </g>
          ))}

          {/* Red Cherry Shrimps grazing on substrate & rock */}
          <g>
            <g transform="translate(210, 325)">
              <animateTransform
                attributeName="transform"
                type="translate"
                values="210 325; 238 320; 210 325"
                dur="9s"
                repeatCount="indefinite"
              />
              <ellipse cx="0" cy="0" rx="8" ry="3.5" fill="#fb7185" />
              <path d="M7 -1 L 15 -5 M 7 0 L 16 -1" stroke="#fda4af" strokeWidth="0.9" />
            </g>
            <g transform="translate(430, 328) scale(-1,1)">
              <ellipse cx="0" cy="0" rx="7.5" ry="3.2" fill="#f43f5e" />
              <path d="M7 -1 L 14 -5 M 7 0 L 15 -1" stroke="#fda4af" strokeWidth="0.9" />
            </g>
          </g>

          {/* CO2 Diffuser Pearls */}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              cx={545 + (i % 2 === 0 ? 4 : -4)}
              cy="325"
              r={1.6 + (i % 3) * 0.6}
              fill="#d1fae5"
              opacity="0.7"
            >
              <animate
                attributeName="cy"
                from="328"
                to="40"
                dur={`${3.8 + i * 0.6}s`}
                begin={`${i * 0.7}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.8;0.4;0"
                dur={`${3.8 + i * 0.6}s`}
                begin={`${i * 0.7}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </svg>

        {/* Bottom Caption Overlay */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-200/10 bg-[#04100e]/75 px-5 py-3 text-xs text-emerald-100/75">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Custom Nature Aquascapes • Ready-to-Keep in Bengaluru</span>
          </div>
          <span className="font-medium text-amber-200/90">
            Same-Day Live Delivery
          </span>
        </div>
      </div>
    </div>
  );
}
