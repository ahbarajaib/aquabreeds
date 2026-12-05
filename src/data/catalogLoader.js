import catalogData from './catalog.json';
import { WHATSAPP_NUMBER } from './siteConfig';

const fishAssetUrls = import.meta.glob('../assets/fish/*.{avif,jpg}', {
  eager: true,
  import: 'default',
});

function resolveImage(item) {
  const avif = fishAssetUrls[`../assets/fish/${item.image}.avif`];
  const fallback = fishAssetUrls[`../assets/fish/${item.image}.jpg`];

  if (!avif && !fallback) return null;

  return {
    avif,
    fallback: fallback || avif,
    width: item.width,
    height: item.height,
    alt: `${item.name} bred by AquaBreeds Bengaluru`,
  };
}

export const CATALOG_CATEGORIES = catalogData.categories;

export const CATALOG_ITEMS = catalogData.items.map((item) => ({
  ...item,
  formattedPrice: `₹${item.price.toLocaleString('en-IN')}`,
  imageAsset: resolveImage(item),
}));

export function buildCatalogWhatsAppUrl(item) {
  const formattedPrice = `₹${item.price.toLocaleString('en-IN')}`;
  const message = `Hi Anwaar, I'd like to enquire about ${item.name} (${formattedPrice} ${item.unit}). Saw this on AquaBreeds.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
