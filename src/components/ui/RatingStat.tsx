import StarRating from '@/components/ui/StarRating'

// One rating summary in the page header: source mark, big number, stars, review count.
// The same layout serves every source so they read side by side.
export function RatingStat({
  mark,
  name,
  rating,
  count,
  countLabel,
  href,
}: {
  mark: React.ReactNode
  name: string
  rating: number
  count: number
  countLabel: string
  href?: string
}) {
  const body = (
    <>
      <span aria-hidden="true" className="self-center">{mark}</span>
      <span className="font-display text-4xl">{rating.toFixed(1)}</span>
      <span className="flex flex-col items-start gap-0.5">
        <StarRating value={rating} />
        <span className="text-muted text-[11px] font-medium tracking-[0.08em] uppercase">
          {count} {countLabel}
        </span>
      </span>
    </>
  )
  const cls = 'flex items-baseline gap-3'
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name}: ${rating.toFixed(1)}, ${count} ${countLabel}`} className={`${cls} hover:opacity-80 transition-opacity`}>
      {body}
    </a>
  ) : (
    <div role="group" aria-label={`${name}: ${rating.toFixed(1)}, ${count} ${countLabel}`} className={cls}>
      {body}
    </div>
  )
}

// Simple brand badges drawn inline. Swap for the official logo files if the brand
// guidelines require them.
export function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="26" height="26">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.5 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.1 5.5c4.2-3.9 7.2-9.6 7.2-16.9z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.3.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.1-5.5c-2 1.3-4.5 2.1-8.8 2.1-6.3 0-11.6-4-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  )
}

export function TripAdvisorMark() {
  return (
    <svg viewBox="0 0 48 48" width="26" height="26">
      <circle cx="24" cy="24" r="24" fill="#34E0A1" />
      <circle cx="16" cy="25" r="7" fill="#fff" stroke="#000" strokeWidth="2" />
      <circle cx="32" cy="25" r="7" fill="#fff" stroke="#000" strokeWidth="2" />
      <circle cx="16" cy="25" r="3" fill="#000" />
      <circle cx="32" cy="25" r="3" fill="#000" />
      <path d="M10 17c4-4 8-5 14-5s10 1 14 5" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
