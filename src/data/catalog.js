export const WHATSAPP_NUMBER = '917411062397';
export const DISPLAY_PHONE = '+91 74110 62397';
export const INSTAGRAM_URL =
  'https://www.instagram.com/aqua_breeds?knvt=MWk0YjIxZHpwejNqaQ%3D%3D&utm_source=qr';
export const PICKUP_AREA = 'Jayanagar 1st Block, Bengaluru';

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Anwaar, I'd like to order fish. I saw your website and wanted to check what's available.";

export const SPECIES = [
  {
    id: 'molly',
    name: 'Platinum Balloon Mollies',
    tag: 'Community Favorite',
    summary:
      'Pearly-white, round-bodied livebearers raised in hard Bengaluru water for smooth tank acclimation.',
    inquiry:
      "Hi Anwaar, I'd like to check availability and pricing for Platinum Balloon Mollies.",
  },
  {
    id: 'guppy',
    name: 'Fancy Guppies',
    tag: 'Vibrant Strains',
    summary:
      'Selectively paired strains with flowing finnage, active schooling behaviour, and hardy tank genetics.',
    inquiry:
      "Hi Anwaar, I'd like to check which Fancy Guppy strains are currently available.",
  },
  {
    id: 'cpd',
    name: 'Celestial Pearl Danios',
    tag: 'Planted Nano Gem',
    summary:
      'Pearl-spotted micro rasboras with vivid orange-red fins—ideal for peaceful planted aquariums.',
    inquiry:
      "Hi Anwaar, I'd like to check availability and pricing for Celestial Pearl Danios.",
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

export function buildWhatsAppUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
