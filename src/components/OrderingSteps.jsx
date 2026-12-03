import { ArrowRight } from 'lucide-react';
import { ORDER_STEPS } from '../data/siteConfig';

export default function OrderingSteps() {
  return (
    <section aria-labelledby="ordering-heading" className="mt-12">
      <h2
        id="ordering-heading"
        className="font-display text-3xl font-semibold text-emerald-50 sm:text-4xl"
      >
        How Ordering Works
      </h2>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {ORDER_STEPS.map((item, idx) => (
          <div key={item.step} className="glass-panel relative rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-300/35 bg-emerald-400/15 text-xs font-bold text-emerald-200">
                {item.step}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-emerald-300/30 to-transparent" />
              {idx < ORDER_STEPS.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-3.5 w-3.5 text-emerald-300/50 md:block"
                />
              )}
            </div>
            <h3 className="mt-3.5 font-display text-xl font-semibold text-emerald-50">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/85">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
