export default function WriteGoogleReviewButton({ url, label, className = '' }: { url: string; label: string; className?: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block border border-olive text-olive rounded-sm px-5 py-3 text-xs font-semibold tracking-widest uppercase hover:bg-olive hover:text-cream transition-colors ${className}`}
    >
      {label}
    </a>
  )
}
