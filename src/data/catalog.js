import cpdAvif from '../assets/fish/cpd.avif';
import cpdJpg from '../assets/fish/cpd.jpg';
import guppyAvif from '../assets/fish/guppy.avif';
import guppyJpg from '../assets/fish/guppy.jpg';
import mollyAvif from '../assets/fish/molly.avif';
import mollyJpg from '../assets/fish/molly.jpg';
import tankAvif from '../assets/fish/tank.avif';
import tankJpg from '../assets/fish/tank.jpg';

export const WHATSAPP_NUMBER = '917411062397';
export const DISPLAY_PHONE = '+91 74110 62397';
export const INSTAGRAM_URL =
  'https://www.instagram.com/aqua_breeds?knvt=MWk0YjIxZHpwejNqaQ%3D%3D&utm_source=qr';
export const PICKUP_AREA = 'Jayanagar 1st Block, Bengaluru';

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Anwaar, I'd like to order fish. I saw your website and wanted to check what's available.";

export const HERO_TANK_IMAGE = {
  avif: tankAvif,
  fallback: tankJpg,
  width: 840,
  height: 420,
  alt: 'Planted home breeding aquarium setup at AquaBreeds Bengaluru in Jayanagar 1st Block',
};

/**
 * SINGLE FILE TO EDIT FOR ALL FISH, PHOTOS, PACKS, PRICES & MESSAGES:
 * - Add/remove objects in SPECIES to create/remove fish cards and /fish/:slug pages.
 * - Set numeric `price` on any pack (e.g. price: 150) when finalized to show prices automatically.
 * - Customize `whatsappTemplate` / `inquiryTemplate` using `{pack}` and `{price}`.
 */
export const SPECIES = [
  {
    id: 'molly',
    slug: 'platinum-balloon-mollies',
    name: 'Platinum Balloon Mollies',
    tag: 'Community Favorite',
    inStock: true,
    image: {
      avif: mollyAvif,
      fallback: mollyJpg,
      width: 480,
      height: 480,
      alt: 'Pair of Platinum Balloon Mollies bred by AquaBreeds Bengaluru',
    },
    summary:
      'Pearly-white, round-bodied livebearers raised in hard Bengaluru water for smooth tank acclimation.',
    details:
      'Selectively raised in our Jayanagar home setup, these Platinum Balloon Mollies feature a bright pearly sheen, compact rounded body, and calm community temperament. Acclimated to Bengaluru tap water so they settle quickly.',
    packs: [
      { id: '1-fish', label: '1 Fish', price: null },
      { id: '1-pair', label: '1 Pair', price: null },
      { id: '3-pair', label: '3 Pairs', price: null, badge: 'Popular' },
    ],
    inquiryTemplate:
      "Hi Anwaar, I'd like to enquire about availability and pricing for {pack} of Platinum Balloon Mollies. Saw this on AquaBreeds.",
    whatsappTemplate:
      "Hi Anwaar, I'd like to order {pack} of Platinum Balloon Mollies (₹{price}). Saw this on AquaBreeds.",
  },
  {
    id: 'guppy',
    slug: 'fancy-guppies',
    name: 'Fancy Guppies',
    tag: 'Vibrant Strains',
    inStock: true,
    image: {
      avif: guppyAvif,
      fallback: guppyJpg,
      width: 600,
      height: 568,
      alt: 'Fancy Guppy with iridescent blue body and spotted orange tail at AquaBreeds Bengaluru',
    },
    summary:
      'Selectively paired strains with flowing finnage, active schooling behaviour, and hardy tank genetics.',
    details:
      'Bred in small batches for vivid tail coloration, clean finnage, and strong vitality. Active mid-to-top swimmers that bring constant colour and movement to planted or beginner freshwater tanks.',
    packs: [
      { id: '1-fish', label: '1 Fish', price: null },
      { id: '1-pair', label: '1 Pair', price: null },
      { id: '3-pair', label: '3 Pairs', price: null, badge: 'Popular' },
    ],
    inquiryTemplate:
      "Hi Anwaar, I'd like to check available strains and pricing for {pack} of Fancy Guppies. Saw this on AquaBreeds.",
    whatsappTemplate:
      "Hi Anwaar, I'd like to order {pack} of Fancy Guppies (₹{price}). Please share the strains currently available.",
  },
  {
    id: 'cpd',
    slug: 'celestial-pearl-danios',
    name: 'Celestial Pearl Danios',
    tag: 'Planted Nano Gem',
    inStock: true,
    image: {
      avif: cpdAvif,
      fallback: cpdJpg,
      width: 606,
      height: 570,
      alt: 'Celestial Pearl Danio with pearl spots and red-striped fins in planted tank',
    },
    summary:
      'Pearl-spotted micro rasboras with vivid orange-red fins—ideal for peaceful planted aquariums.',
    details:
      'Also known as Galaxy Rasboras, our home-bred Celestial Pearl Danios show crisp golden pearl spotting across slate-blue flanks and bright orange-red fins. Best kept in small shoals inside peaceful nano or planted aquariums.',
    packs: [
      { id: '1-fish', label: '1 Fish', price: null },
      { id: '1-pair', label: '1 Pair', price: null },
      { id: '3-pair', label: '3 Pairs', price: null, badge: 'Best for Shoaling' },
    ],
    inquiryTemplate:
      "Hi Anwaar, I'd like to enquire about availability and pricing for {pack} of Celestial Pearl Danios. Saw this on AquaBreeds.",
    whatsappTemplate:
      "Hi Anwaar, I'd like to order {pack} of Celestial Pearl Danios (₹{price}). Saw this on AquaBreeds.",
  },
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Message on WhatsApp',
    description:
      'Tell us which species and count you want, along with your Bengaluru delivery area or pickup preference.',
  },
  {
    step: '02',
    title: 'Confirm Fish & Price',
    description:
      'We share real tank photos or videos of your batch, confirm pricing, and lock in your slot.',
  },
  {
    step: '03',
    title: 'Same-Day Delivery or Pickup',
    description:
      'Dispatched via Rapido or Porter across Bengaluru (free above ₹2,500), or pick up at Jayanagar 1st Block by prior call.',
  },
];

/**
 * Sample placeholder testimonials for initial launch—replace with real customer
 * quotes or WhatsApp review screenshots as they come in.
 */
export const REVIEWS = [
  {
    quote:
      'Picked up a trio of Platinum Balloon Mollies from Jayanagar—super active from day one and settled straight into my planted tank.',
    author: 'Rohan M.',
    area: 'Koramangala, Bengaluru',
  },
  {
    quote:
      'Anwaar shared tank videos on WhatsApp before dispatching my Celestial Pearl Danios via Porter. Packed neatly and arrived healthy within two hours.',
    author: 'Karthik S.',
    area: 'Indiranagar, Bengaluru',
  },
];

export function getLowestPrice(fish) {
  const prices = (fish?.packs ?? [])
    .map((pack) => pack.price)
    .filter((price) => typeof price === 'number' && price > 0);
  if (!prices.length) return null;
  return Math.min(...prices);
}

export function getFishBySlug(slug) {
  return SPECIES.find((fish) => fish.slug === slug);
}

export function buildFishOrderMessage(fish, pack) {
  if (!fish) return DEFAULT_WHATSAPP_MESSAGE;
  if (!pack) {
    return `Hi Anwaar, I'd like to check availability and pricing for ${fish.name}.`;
  }

  const hasPrice = typeof pack.price === 'number' && pack.price > 0;
  if (!hasPrice) {
    const template =
      fish.inquiryTemplate ||
      "Hi Anwaar, I'd like to enquire about availability and pricing for {pack} of {name}.";
    return template.replaceAll('{pack}', pack.label).replaceAll('{name}', fish.name);
  }

  const template =
    fish.whatsappTemplate ||
    "Hi Anwaar, I'd like to order {pack} of {name} (₹{price}).";
  return template
    .replaceAll('{pack}', pack.label)
    .replaceAll('{price}', String(pack.price))
    .replaceAll('{name}', fish.name);
}

export function buildWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
