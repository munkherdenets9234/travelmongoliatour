import Image from 'next/image'
import type { Translation } from '@/types/i18n'

export default function TripAdvisorSection({ t }: { t: Translation }) {
  const ta = t.tripadvisor

  return (
    <section className="py-8 sm:px-6 container mx-auto">
      <div className="relative overflow-hidden rounded-2xl min-h-[160px] flex flex-col items-center justify-center">
        {/* Background image */}
        <Image
          src="/images/advisory.jpg"
          alt="Mongolia landscape"
          fill
          className="object-cover"
          sizes="(max-width: 1280px) 60vw, 1152px"
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center py-10 gap-4">
          <p className="text-cream text-base sm:text-lg font-medium px-24 leading-relaxed">
            {ta.description}
          </p>
        </div>
      </div>
    </section>
  )
}
