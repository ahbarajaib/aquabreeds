export const WHATSAPP_NUMBER = '917411062397';
export const DISPLAY_PHONE = '+91 74110 62397';
export const GOOGLE_MAPS_SHORT_URL = 'https://maps.app.goo.gl/UGxFKvAf8SeYUA2f7';
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=12.9430734,77.5882967&hl=en&z=16&output=embed';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CATALOG_CATEGORIES = [
  {
    id: 'fishes',
    tag: 'Quarantined Livestock',
    title: 'Exotic Aquarium Fishes',
    subtitle: 'Vibrant community schoolers, nano species & centerpiece beauties',
    highlights: [
      'Cardinal & Neon Tetras, Harlequin Rasboras',
      'Halfmoon Bettas, Guppies & Dwarf Corydoras',
      'Algae crew: Otocinclus, Siamese Algae Eaters',
    ],
    accent: 'from-cyan-400/20 via-emerald-400/10 to-transparent',
    badgeColor: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
    whatsappPrompt:
      'Hi Aquascape Bengaluru! I am interested in your Exotic Aquarium Fishes available for same-day delivery.',
  },
  {
    id: 'shrimps',
    tag: 'Colony Bred',
    title: 'Dwarf Ornamental Shrimps',
    subtitle: 'Hardy, home-acclimated freshwater shrimps for planted tanks',
    highlights: [
      'Fire Red Cherry, Blood Mary & Blue Dream',
      'Crystal Red Caridina & Yellow Golden Back',
      'Amano Algae-Eating Shrimps (active cleaners)',
    ],
    accent: 'from-rose-400/20 via-amber-400/10 to-transparent',
    badgeColor: 'text-rose-300 border-rose-400/30 bg-rose-400/10',
    whatsappPrompt:
      'Hi Aquascape Bengaluru! Could you share available Dwarf Shrimps and colony pricing?',
  },
  {
    id: 'plants',
    tag: 'Snail & Algae Free',
    title: 'Live Aquatic Plants',
    subtitle: 'Submerged-grown & tissue-culture flora ready for your scape',
    highlights: [
      'Anubias Nana Petite, Bucephalandra & Java Fern',
      'Monte Carlo, Dwarf Hairgrass & Mosses',
      'Vibrant red stems: Rotala Blood Red, Ludwigia',
    ],
    accent: 'from-emerald-400/25 via-teal-400/10 to-transparent',
    badgeColor: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
    whatsappPrompt:
      'Hi Aquascape Bengaluru! I would like to order Live Aquatic Plants for same-day Bangalore delivery.',
  },
  {
    id: 'ready-tanks',
    tag: 'Plug & Admire',
    title: 'Ready-to-Keep Aquariums',
    subtitle: 'Complete designer rimless aquascapes, cycled & delivered set up',
    highlights: [
      'Low-iron ultra-clear glass nano & 2ft/3ft setups',
      'Curated driftwood, Dragon/Seiryu stone hardscape',
      'Includes full-spectrum LED, silent filter & livestock',
    ],
    accent: 'from-amber-300/20 via-emerald-400/10 to-transparent',
    badgeColor: 'text-amber-200 border-amber-300/30 bg-amber-300/10',
    whatsappPrompt:
      'Hi Aquascape Bengaluru! I am looking for a Ready-to-Keep planted aquarium setup delivered in Bangalore.',
  },
  {
    id: 'natural-food',
    tag: '100% Natural Nutrition',
    title: 'Natural Fish & Shrimp Food',
    subtitle: 'Clean, preservative-free diets crafted for color & vitality',
    highlights: [
      'Organic Spirulina, Moringa & Bee Pollen Shrimp Bites',
      'Freeze-dried Bloodworms, Daphnia & Brine Shrimp',
      'Indian Almond Leaves, Alder Cones & Botanicals',
    ],
    accent: 'from-lime-400/20 via-emerald-400/10 to-transparent',
    badgeColor: 'text-lime-300 border-lime-400/30 bg-lime-400/10',
    whatsappPrompt:
      'Hi Aquascape Bengaluru! I want to check your Natural Fish & Shrimp Food range.',
  },
];

export const BANGALORE_ZONES = [
  'Basavanagudi & Jayanagar',
  'Koramangala & HSR Layout',
  'Indiranagar & Domlur',
  'Whitefield & Marathahalli',
  'Malleshwaram & Sadashivanagar',
  'JP Nagar & Bannerghatta Rd',
];
