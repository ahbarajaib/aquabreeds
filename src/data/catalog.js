export const WHATSAPP_NUMBER = '917411062397';
export const DISPLAY_PHONE = '+91 74110 62397';
export const GOOGLE_MAPS_SHORT_URL = 'https://maps.app.goo.gl/UGxFKvAf8SeYUA2f7';
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=12.9430734,77.5882967&hl=en&z=16&output=embed';

export const TRUST_HIGHLIGHTS = [
  'Home-Bred Freshwater Fishes',
  'Selective Breeding & Raising',
  'Guaranteed Healthy Stock',
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
