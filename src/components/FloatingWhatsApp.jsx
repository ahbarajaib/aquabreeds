import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Hi Aquascape Bengaluru! I have a quick question about fishes, shrimps, plants, or a ready aquarium.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aquascape Bengaluru on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#032111] shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition-transform duration-200 hover:scale-105"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
