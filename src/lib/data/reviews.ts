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
