import Link from 'next/link'
import StarRating from '@/components/ui/StarRating'
import SourceBadge from '@/components/ui/SourceBadge'
import ExpandableQuote from '@/components/ui/ExpandableQuote'
import WriteGoogleReviewButton from '@/components/ui/WriteGoogleReviewButton'
import type { Translation, Locale } from '@/types/i18n'
import { GoogleRatingBadge } from '@/components/sections/GooglePlacesSection'
import type { ReviewSource, GooglePlaces } from '@/lib/data/reviews'

export interface ReviewDisplayItem {
  id: string
  customer: string
  star: number
  quote: string
  context: string
  source: ReviewSource
  photoUrl?: string
}

export default function ReviewsSection({
  reviews,
  total,
  average,
  t,
  locale,
  googleUrl,
  googlePlaces,
}: {
  reviews: ReviewDisplayItem[]
  total: number
  average: number
  t: Translation
  locale: Locale
  googleUrl?: string | null
  googlePlaces?: GooglePlaces | null
}) {
  const r = t.reviews

  if (reviews.length === 0) return null

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 text-center">
        <p className="text-olive text-[10px] tracking-[0.3em] uppercase mb-4">{r.eyebrow}</p>
        <h2 className="text-ink font-display text-3xl sm:text-4xl font-medium mb-8">
          {r.title} <span className="italic">{r.title_italic}</span>
        </h2>

        <div className="flex items-baseline justify-center gap-3 mb-12">
          <span className="text-ink font-display text-4xl">{average.toFixed(1)}</span>
          <span className="flex flex-col items-start gap-0.5">
            <StarRating value={average} />
            <span className="text-muted text-[11px] font-medium tracking-[0.08em] uppercase">
              {total} {r.reviews_label}
            </span>
          </span>
        </div>

        {googlePlaces && <GoogleRatingBadge google={googlePlaces} t={t} className="mb-10" />}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {reviews.map((item) => (
            <div key={item.id} className="bg-panel rounded-md p-6 shadow-[0_10px_26px_rgba(30,27,22,0.08)]">
              <div className="mb-3">
                <StarRating value={item.star} />
              </div>
              {item.quote.trim() && (
                <ExpandableQuote text={item.quote} className="text-muted text-sm leading-relaxed mb-4" />
              )}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-warm-gray text-[11px] font-medium tracking-[0.06em] uppercase">
                {item.photoUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.photoUrl} alt="" width={24} height={24} referrerPolicy="no-referrer" className="w-6 h-6 rounded-full object-cover" />
                )}
                <span>
                  {item.customer}
                  {item.context && <> · {item.context}</>}
                </span>
                <SourceBadge source={item.source} t={t} />
              </div>
            </div>
          ))}
        </div>

        <Link
          href={`/${locale}/reviews`}
          className="inline-block mt-10 text-ink text-xs font-semibold tracking-[0.1em] uppercase border-b border-ink pb-1 hover:text-olive hover:border-olive transition-colors"
        >
          {r.cta} →
        </Link>
        {googleUrl && (
          <div className="mt-6">
            <WriteGoogleReviewButton url={googleUrl} label={r.write_google} />
          </div>
        )}
      </div>
    </section>
  )
}
