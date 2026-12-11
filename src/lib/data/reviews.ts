// Backed by the DigitalService API's `/reviews` resource — see src/lib/api/client.ts.
import { apiGet } from '@/lib/api/client'
import type { Locale } from '@/types/i18n'

export type ReviewSource = 'website' | 'tripadvisor' | 'google' | 'other'

export interface Review {
  id: string
  customer: string
  star: number
  quote: string
  tourSlug: string
  partner: string
  source: ReviewSource
  photoUrl?: string
}

interface BackendReview {
  id: string
  related_customer: string
  star: number
  review: string
  related_tour: string
  related_partner: string
  source?: string
  reviewer_photo_url?: string
}

const KNOWN_SOURCES: ReviewSource[] = ['website', 'tripadvisor', 'google', 'other']

function mapSource(s: string | undefined): ReviewSource {
  return KNOWN_SOURCES.find((k) => k === s) ?? 'tripadvisor'
}

function mapReview(r: BackendReview): Review {
  return {
    id: r.id,
    customer: r.related_customer,
    star: r.star,
    quote: r.review,
    tourSlug: r.related_tour ?? '',
    partner: r.related_partner ?? '',
    source: mapSource(r.source),
    photoUrl: r.reviewer_photo_url || undefined,
  }
}

export interface ReviewFilters {
  tour?: string
  partner?: string
  page?: number
  pageSize?: number
}

export async function getReviews(locale: Locale, filters: ReviewFilters = {}) {
  const page = filters.page ?? 1
  const pageSize = filters.pageSize ?? 20
  const { data, meta } = await apiGet<BackendReview[]>('/reviews', {
    tour: filters.tour,
    partner: filters.partner,
    page,
    limit: pageSize,
    lang: locale,
  })
  // The Go backend serializes an empty result set as `null`, not `[]`.
  const items = (data ?? []).map(mapReview)
  const total = meta?.total ?? items.length
  return { items, total, page, pageSize, hasMore: page * pageSize < total }
}

// `total` is the backend's full count; `average` covers the newest 100 reviews, the most one request returns.
export async function getReviewSummary(locale: Locale) {
  const { items, total } = await getReviews(locale, { pageSize: 100 })
  const average = items.length > 0 ? items.reduce((sum, r) => sum + r.star, 0) / items.length : 0
  return { items, total, average }
}

// Average and count of the reviews that came from one source, or null when there are none.
export function sourceStat(items: Review[], source: ReviewSource): { rating: number; count: number } | null {
  const own = items.filter((r) => r.source === source)
  if (own.length === 0) return null
  return { count: own.length, rating: own.reduce((sum, r) => sum + r.star, 0) / own.length }
}

export async function getAllReviews(locale: Locale): Promise<Review[]> {
  const { items } = await getReviews(locale, { pageSize: 100 })
  return items
}

// URL customers use to review the business on Google, or null when the feature is off, the tenant is
// not connected (backend 404) or the lookup fails. Never throws: the button simply stays hidden.
export async function getGoogleReviewLink(): Promise<string | null> {
  try {
    const { data } = await apiGet<{ write_review_url?: string }>('/reviews/google-link', undefined, { revalidate: 60 })
    return data?.write_review_url || null
  } catch {
    return null
  }
}

export interface GoogleReview {
  authorName: string
  authorUri?: string
  authorPhotoUrl?: string
  relativeTime: string
  text: string
  rating: number
  publishTime?: string
}

export interface GooglePlaces {
  placeId: string
  name: string
  mapsUri?: string
  rating: number
  userRatingCount: number
  reviews: GoogleReview[]
  showReviews: boolean
}

interface BackendGooglePlaces {
  place_id?: string
  name?: string
  maps_uri?: string
  rating?: number
  user_rating_count?: number
  reviews?: {
    author_name?: string
    author_uri?: string
    author_photo_url?: string
    relative_time?: string
    text?: string
    rating?: number
    publish_time?: string
  }[] | null
  show_reviews?: boolean
}

// Only http(s) URLs are ever linked or loaded, whatever the upstream sends.
function safeUrl(u: string | undefined): string | undefined {
  return u && /^https?:\/\//i.test(u) ? u : undefined
}

// Google rating, Google reviews and place id from the backend's Places proxy, or null when it is not
// configured (404), the lookup fails or the payload is unusable. Never throws; the API key stays server-side.
export async function getGooglePlaces(locale: Locale): Promise<GooglePlaces | null> {
  try {
    const { data } = await apiGet<BackendGooglePlaces>('/reviews/google-places', { lang: locale }, { revalidate: 300 })
    if (!data) return null
    const showReviews = data.show_reviews === true
    const reviews: GoogleReview[] = showReviews
      ? (data.reviews ?? [])
          .filter((r) => r.text?.trim())
          .map((r) => ({
            authorName: r.author_name ?? '',
            authorUri: safeUrl(r.author_uri),
            authorPhotoUrl: safeUrl(r.author_photo_url),
            relativeTime: r.relative_time ?? '',
            text: r.text ?? '',
            rating: r.rating ?? 0,
            publishTime: r.publish_time,
          }))
      : []
    return {
      placeId: data.place_id ?? '',
      name: data.name ?? '',
      mapsUri: safeUrl(data.maps_uri),
      rating: data.rating ?? 0,
      userRatingCount: data.user_rating_count ?? 0,
      reviews,
      showReviews: showReviews && reviews.length > 0,
    }
  } catch {
    return null
  }
}
