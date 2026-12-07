import tankAvif from '../assets/fish/tank.avif';
import tankJpg from '../assets/fish/tank.jpg';

export const WHATSAPP_NUMBER = '917411062397';
export const DISPLAY_PHONE = '+91 74110 62397';
export const INSTAGRAM_URL =
  'https://www.instagram.com/aqua_breeds?knvt=MWk0YjIxZHpwejNqaQ%3D%3D&utm_source=qr';
export const PICKUP_AREA = 'Jayanagar 1st Block, Bengaluru';

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Anwaar, I'd like to enquire about available fishes. I saw your website.";

export const HERO_TANK_IMAGE = {
  avif: tankAvif,
  fallback: tankJpg,
  width: 840,
  height: 420,
  alt: 'Planted home breeding aquarium setup at AquaBreeds Bengaluru in Jayanagar 1st Block',
};

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Message on WhatsApp',
    description:
      'Let us know what you are looking for, along with your Bengaluru delivery area or visit preference.',
  },
  {
    step: '02',
    title: 'Confirm Availability',
    description:
      'We share real tank photos or videos of available stock and confirm your delivery or visit slot.',
  },
  {
    step: '03',
    title: 'Same-Day Delivery or Visit',
    description:
      'Dispatched via Rapido or Porter across Bengaluru (free above ₹2,500), or visit Jayanagar 1st Block by prior call or WhatsApp.',
  },
];

/**
 * Sample placeholder testimonials for initial launch—replace with real customer
 * quotes or WhatsApp review screenshots as they come in.
 */
export const REVIEWS = [
  {
    quote:
      'Picked up healthy home-bred fishes from Jayanagar—super active from day one and settled straight into my planted tank.',
    author: 'Rohan M.',
    area: 'Koramangala, Bengaluru',
  },
  {
    quote:
      'Anwaar shared tank videos on WhatsApp before dispatching via Porter. Packed neatly and arrived healthy within two hours.',
    author: 'Karthik S.',
    area: 'Indiranagar, Bengaluru',
  },
];

export function buildWhatsAppUrl() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`;
}
