import StarRating from '@/components/ui/StarRating'
import ExpandableQuote from '@/components/ui/ExpandableQuote'
import type { GooglePlaces } from '@/lib/data/reviews'
import type { Translation } from '@/types/i18n'

function fill(template: string, vars: Record<string, string | number>) {
  return Object.entries(vars).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, String(v)), template)
}

// Rating badge: "4.8 on Google (42 reviews)" with stars, linking to the Maps listing when known.
export function GoogleRatingBadge({ google, t, className }: { google: GooglePlaces; t: Translation; className?: string }) {
  if (!(google.rating > 0)) return null
  const r = t.reviews
  const label = google.userRatingCount > 0 ? r.google_badge : r.google_badge_no_count
  const content = (
    <>
      <StarRating value={google.rating} />
      <span className="text-ink text-xs font-medium">
        {fill(label, { rating: google.rating.toFixed(1), count: google.userRatingCount })}
      </span>
    </>
  )
  const cls = `inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 ${className ?? ''}`
  return google.mapsUri ? (
    <a href={google.mapsUri} target="_blank" rel="noopener noreferrer" aria-label={r.google_view_maps} className={`${cls} hover:border-olive transition-colors`}>
      {content}
    </a>
  ) : (
    <span className={cls}>{content}</span>
  )
}

export default function GooglePlacesSection({ google, t }: { google: GooglePlaces | null; t: Translation }) {
  if (!google || !google.showReviews) return null
  const r = t.reviews
  return (
    <section className="container mx-auto px-6 sm:px-14 py-10">
      <h2 className="font-display text-2xl sm:text-3xl text-ink text-center mb-8">{r.google_reviews_title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {google.reviews.map((item, i) => (
          <div key={`${item.authorName}-${item.publishTime ?? i}`} className="bg-white rounded-md p-6 border border-border">
            <div className="flex items-center gap-3 mb-3">
              {item.authorPhotoUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.authorPhotoUrl} alt="" width={32} height={32} referrerPolicy="no-referrer" className="w-8 h-8 rounded-full object-cover" />
              )}
              <div className="min-w-0">
                {item.authorUri ? (
                  <a href={item.authorUri} target="_blank" rel="noopener noreferrer" className="text-ink text-sm font-semibold hover:text-olive transition-colors">
                    {item.authorName}
                  </a>
                ) : (
                  <span className="text-ink text-sm font-semibold">{item.authorName}</span>
                )}
                <div className="flex items-center gap-2">
                  <StarRating value={item.rating} />
                  {item.relativeTime && <span className="text-warm-gray text-[11px]">{item.relativeTime}</span>}
                </div>
              </div>
            </div>
            <ExpandableQuote text={item.text} className="text-brown leading-relaxed" />
          </div>
        ))}
      </div>
      <p className="text-center text-warm-gray text-[11px] font-medium tracking-[0.08em] uppercase mt-6">{r.google_attribution}</p>
    </section>
  )
}

// Embedded Google map for the place. Hidden without a place id or a browser Maps key, never a broken frame.
// The place id comes from the Places data, or from the write-review link when the Places API is off.
function placeIdFromLink(url?: string | null): string {
  if (!url) return ''
  try {
    return new URL(url).searchParams.get('placeid') ?? ''
  } catch {
    return ''
  }
}

export function GoogleMapBlock({ google, writeReviewUrl, t }: { google: GooglePlaces | null; writeReviewUrl?: string | null; t: Translation }) {
  const key = process.env.GOOGLE_MAPS_API_KEY
  const placeId = google?.placeId || placeIdFromLink(writeReviewUrl)
  if (!placeId || !key) return null
  const src = `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(key)}&q=${encodeURIComponent(`place_id:${placeId}`)}`
  return (
    <section className="container mx-auto px-6 sm:px-14 pb-20">
      <h2 className="font-display text-2xl sm:text-3xl text-ink text-center mb-8">{t.reviews.google_map_heading}</h2>
      <iframe
        src={src}
        title={t.reviews.google_map_title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="w-full h-[420px] rounded-md border border-border"
      />
    </section>
  )
}
