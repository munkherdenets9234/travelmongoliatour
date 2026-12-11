import type { ReviewSource } from '@/lib/data/reviews'
import type { Translation } from '@/types/i18n'

const STYLES: Record<ReviewSource, string> = {
  website: 'bg-olive/10 text-olive',
  tripadvisor: 'bg-emerald-50 text-emerald-700',
  google: 'bg-blue-50 text-blue-700',
  other: 'bg-border text-muted',
}

export default function SourceBadge({ source, t }: { source: ReviewSource; t: Translation }) {
  const labels: Record<ReviewSource, string> = {
    website: t.reviews.source_website,
    tripadvisor: t.reviews.source_tripadvisor,
    google: t.reviews.source_google,
    other: t.reviews.source_other,
  }
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-[0.06em] ${STYLES[source]}`}>
      {labels[source]}
    </span>
  )
}
