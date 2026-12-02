/**
 * Reusable SVG symbol definitions for Platinum Balloon Mollies,
 * Fancy Guppies, and Celestial Pearl Danios.
 */
export default function FishDefs({ idPrefix }) {
  return (
    <defs>
      <g id={`${idPrefix}-molly`}>
        <path
          d="M-26 0 C-44 -14 -54 -16 -52 0 C-54 16 -44 14 -26 0Z"
          fill="#DCE2E7"
          stroke="#9FAAB2"
          strokeWidth="1"
        />
        <path
          d="M-8 -19 C-2 -36 14 -33 18 -17Z"
          fill="#E3E8EC"
          stroke="#9FAAB2"
          strokeWidth="1"
        />
        <ellipse
          cx="0"
          cy="2"
          rx="33"
          ry="23"
          fill="#EDF0F2"
          stroke="#9FAAB2"
          strokeWidth="1"
        />
        <ellipse cx="3" cy="11" rx="25" ry="13" fill="#FAFBFC" opacity="0.88" />
        <path
          d="M6 21 C10 30 20 28 18 19Z"
          fill="#DCE2E7"
          stroke="#9FAAB2"
          strokeWidth="1"
        />
        <path
          d="M-4 4 C-12 10 -6 16 3 11Z"
          fill="#DCE2E7"
          stroke="#9FAAB2"
          strokeWidth="1"
        />
        <path
          d="M17 -9 C21 -2 21 8 17 15"
          fill="none"
          stroke="#AEB8BF"
          strokeWidth="1"
        />
        <circle
          cx="23"
          cy="-4"
          r="4.5"
          fill="#FFFFFF"
          stroke="#9FAAB2"
          strokeWidth="0.8"
        />
        <circle cx="24" cy="-4" r="2.6" fill="#1C1F22" />
        <path
          d="M33 2 C35 4 35 6 33 7"
          fill="none"
          stroke="#9FAAB2"
          strokeWidth="1"
        />
      </g>

      <g id={`${idPrefix}-guppy`}>
        <path
          d="M-16 0 C-34 -26 -60 -34 -68 -8 C-70 6 -58 26 -16 3Z"
          fill="#E0407B"
          stroke="#F472B6"
          strokeWidth="0.8"
        />
        <path
          d="M-30 -2 L-62 -12 M-30 0 L-64 2 M-30 2 L-58 14"
          stroke="#F7A8C4"
          strokeWidth="0.8"
          fill="none"
        />
        <circle cx="-48" cy="-6" r="3" fill="#38BDF8" />
        <circle cx="-56" cy="4" r="2.4" fill="#F9C74F" />
        <path
          d="M-4 -7 C-10 -22 -22 -26 -30 -22 C-22 -14 -16 -8 -10 -6Z"
          fill="#3FA7D6"
          stroke="#7DD3FC"
          strokeWidth="0.8"
        />
        <ellipse
          cx="2"
          cy="0"
          rx="21"
          ry="8.5"
          fill="#F6A83B"
          stroke="#C47E1E"
          strokeWidth="0.8"
        />
        <ellipse cx="-8" cy="0" rx="11" ry="7.5" fill="#3FA7D6" opacity="0.9" />
        <ellipse cx="6" cy="3" rx="12" ry="3.5" fill="#FFD58A" opacity="0.75" />
        <path d="M-2 4 C-8 10 -2 12 2 8Z" fill="#F6A83B" />
        <path
          d="M11 -6 C14 -2 14 3 11 6"
          fill="none"
          stroke="#C47E1E"
          strokeWidth="0.8"
        />
        <circle cx="14" cy="-2" r="2.8" fill="#FFFFFF" />
        <circle cx="14.6" cy="-2" r="1.7" fill="#1C1F22" />
      </g>

      <g id={`${idPrefix}-cpd`}>
        <path
          d="M-22 0 L-35 -9 L-31 0 L-35 9Z"
          fill="#F0643B"
          stroke="#FB923C"
          strokeWidth="0.6"
        />
        <path
          d="M-9 -7 L-2 -15 L7 -7Z"
          fill="#F0643B"
          stroke="#FB923C"
          strokeWidth="0.6"
        />
        <path
          d="M-7 7 L2 15 L11 7Z"
          fill="#F0643B"
          stroke="#FB923C"
          strokeWidth="0.6"
        />
        <ellipse
          cx="0"
          cy="0"
          rx="24"
          ry="8"
          fill="#335573"
          stroke="#648BAE"
          strokeWidth="0.9"
        />
        <ellipse cx="-3" cy="-3" rx="17" ry="2.6" fill="#4B789E" opacity="0.75" />
        <circle cx="-16" cy="-2" r="1.4" fill="#F8E7B0" />
        <circle cx="-10" cy="2" r="1.5" fill="#F8E7B0" />
        <circle cx="-5" cy="-3" r="1.4" fill="#F8E7B0" />
        <circle cx="1" cy="1" r="1.6" fill="#F8E7B0" />
        <circle cx="6" cy="-3" r="1.4" fill="#F8E7B0" />
        <circle cx="9" cy="3" r="1.4" fill="#F8E7B0" />
        <circle cx="-13" cy="4" r="1.2" fill="#F8E7B0" />
        <circle cx="-1" cy="-5" r="1.1" fill="#F8E7B0" />
        <circle cx="17" cy="-2" r="2.6" fill="#EAB308" />
        <circle cx="17.4" cy="-2" r="1.6" fill="#1B1B1B" />
      </g>
    </defs>
  );
}
