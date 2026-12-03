import { Quote } from 'lucide-react';
import { INSTAGRAM_URL, PICKUP_AREA, REVIEWS } from '../data/siteConfig';
import { InstagramIcon } from './Icons';

export default function BreederReviews() {
  return (
    <section aria-labelledby="breeder-heading" className="mt-12 grid gap-6 lg:grid-cols-12">
      <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
        <div>
          <span className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">
            Meet the Breeder
          </span>
          <h2
            id="breeder-heading"
            className="mt-2 font-display text-3xl font-semibold text-emerald-50"
          >
            Bred by Anwaar in Jayanagar
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-emerald-50/90">
            Hi, I&apos;m Anwaar. For the past year, I&apos;ve been selectively breeding and
            raising multiple aquarium fishes in my home setup in {PICKUP_AREA}.
          </p>
        </div>

        <div className="mt-6 space-y-3 border-t border-emerald-200/15 pt-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-emerald-200/85">
            <span className="rounded-full border border-emerald-300/20 bg-white/[0.04] px-2.5 py-0.5">
              1 Year Selective Breeding
            </span>
            <span className="rounded-full border border-emerald-300/20 bg-white/[0.04] px-2.5 py-0.5">
              Jayanagar 1st Block
            </span>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-100 transition-colors hover:bg-emerald-400/20"
          >
            <InstagramIcon className="h-4 w-4 text-emerald-300" />
            <span>@aqua_breeds on Instagram</span>
          </a>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
        {REVIEWS.map((review) => (
          <blockquote
            key={review.author}
            className="glass-panel flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Quote className="h-5 w-5 text-emerald-300/75" />
                <span className="text-[11px] font-medium text-emerald-300/80">
                  Bengaluru Buyer
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-emerald-50/90">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>
            <footer className="mt-4 border-t border-emerald-200/15 pt-3 text-xs">
              <span className="font-semibold text-emerald-100">{review.author}</span>
              <span className="text-emerald-100/75"> • {review.area}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
