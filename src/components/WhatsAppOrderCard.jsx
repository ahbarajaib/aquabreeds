import { useState } from 'react';
import { MessageCircle, Sparkles, Send } from 'lucide-react';
import { BANGALORE_ZONES, CATALOG_CATEGORIES, DISPLAY_PHONE, buildWhatsAppUrl } from '../data/catalog';

export default function WhatsAppOrderCard() {
  const [selectedIds, setSelectedIds] = useState(['fishes', 'plants']);
  const [area, setArea] = useState('Basavanagudi & Jayanagar');
  const [customNote, setCustomNote] = useState('');

  const toggleCategory = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedNames = CATALOG_CATEGORIES.filter((c) => selectedIds.includes(c.id)).map(
    (c) => c.title
  );

  const composedMessage = [
    'Hi Aquascape Bengaluru! 🌿🐠',
    selectedNames.length > 0
      ? `I'm interested in: ${selectedNames.join(', ')}.`
      : "I'd like to know about your upcoming launch & current stock.",
    `Bangalore Area: ${area}`,
    customNote.trim() ? `Notes: ${customNote.trim()}` : null,
    'Please share availability for Same-Day (1-Day) Delivery!',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = buildWhatsAppUrl(composedMessage);

  return (
    <section id="pre-order" className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10">
        {/* Decorative ambient glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-200 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Early Access & Direct Orders
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-emerald-50 sm:text-4xl">
              Reserve Live Stock on WhatsApp Today
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/75 sm:text-base">
              Pick what you are looking for, choose your Bengaluru neighborhood, and message us
              directly at <span className="font-semibold text-emerald-200">{DISPLAY_PHONE}</span>.
              We send real-time tank videos before dispatch!
            </p>

            <div className="mt-6 rounded-2xl border border-emerald-300/15 bg-[#04100e]/60 p-4 text-xs text-emerald-100/75">
              <div className="font-semibold text-emerald-300">WhatsApp Concierge Hours</div>
              <div className="mt-1">Daily: 9:30 AM – 8:30 PM IST • Same-day dispatch cut-off 5:00 PM</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-emerald-200/15 bg-[#04120f]/80 p-5 sm:p-6">
              <div>
                <label className="text-xs font-semibold tracking-wider text-emerald-200/80 uppercase">
                  1. What are you looking for?
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CATALOG_CATEGORIES.map((cat) => {
                    const active = selectedIds.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleCategory(cat.id)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'border-emerald-400 bg-emerald-400/20 text-emerald-100 shadow-[0_0_16px_rgba(52,211,153,0.2)]'
                            : 'border-emerald-200/15 bg-white/5 text-emerald-100/65 hover:border-emerald-300/35 hover:text-emerald-100'
                        }`}
                      >
                        {cat.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="blr-zone"
                    className="block text-xs font-semibold tracking-wider text-emerald-200/80 uppercase"
                  >
                    2. Bengaluru Delivery Zone
                  </label>
                  <select
                    id="blr-zone"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-emerald-200/20 bg-[#071c17] px-3.5 py-2.5 text-sm text-emerald-50 focus:border-emerald-400 focus:outline-none"
                  >
                    {BANGALORE_ZONES.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                    <option value="Other Bangalore Neighborhood">Other Bangalore Neighborhood</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wa-note"
                    className="block text-xs font-semibold tracking-wider text-emerald-200/80 uppercase"
                  >
                    3. Tank Size / Species Note (Optional)
                  </label>
                  <input
                    id="wa-note"
                    type="text"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="e.g. 10 Cherry Shrimp, 2ft ready tank"
                    className="mt-2 w-full rounded-xl border border-emerald-200/20 bg-[#071c17] px-3.5 py-2.5 text-sm text-emerald-50 placeholder:text-emerald-100/35 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs text-emerald-100/60">
                  Opens WhatsApp chat directly with your custom request
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#041914] shadow-[0_0_28px_rgba(52,211,153,0.35)] transition-all hover:bg-emerald-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Request on WhatsApp</span>
                  <Send className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
