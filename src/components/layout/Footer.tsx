import Link from 'next/link'
import Image from 'next/image'
import { getGoogleReviewLink } from '@/lib/data/reviews'
import NewsletterForm from './NewsletterForm'
import type { Translation, Locale } from '@/types/i18n'

export default async function Footer({ t, locale }: { t: Translation; locale: Locale }) {
  const f = t.footer
  const googleUrl = await getGoogleReviewLink()

  const exploreLinks = [
    { key: 'tours', href: `/${locale}/tours` },
    { key: 'aboutMongolia', href: `/${locale}/about-mongolia` },
    { key: 'airportTransfer', href: `/${locale}/airport-transfers` },
    { key: 'carRental', href: `/${locale}/rent-a-car` },
    { key: 'partners', href: `/${locale}/partners` },
    { key: 'reviews', href: `/${locale}/reviews` },
  ] as const

  const companyLinks = [
    { key: 'aboutUs', href: `/${locale}/about` },
    { key: 'journal', href: `/${locale}/journal` },
    { key: 'contact', href: `/${locale}/contact` },
  ] as const
  const careersLink = { href: `/${locale}/careers`, label: t.careers.nav }

  return (
    <footer className="bg-ink text-cream">
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-wrap justify-between gap-12">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full border border-cream/50 flex items-center justify-center">
                <Image src="/images/logo.png" alt="E and S Discovery Mongolia" width={40} height={40} className="w-full h-full object-cover" priority />
                {/* <span className="font-display text-sm font-semibold">E&amp;S</span> */}
              </div>
              <span className="font-display text-lg font-semibold tracking-wide">E and S Discovery Mongolia</span>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed">{f.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-16">
            {/* Explore */}
            <div>
              <h4 className="text-cream/50 text-xs font-semibold tracking-widest uppercase mb-4">{f.exploreHeading}</h4>
              <ul className="space-y-3">
                {exploreLinks.map(({ key, href }) => (
                  <li key={key}>
                    <Link href={href} className="text-cream/80 hover:text-cream text-sm transition-colors">
                      {f.links[key]}
                    </Link>
                  </li>
                ))}
                {googleUrl && (
                  <li>
                    <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-cream text-sm transition-colors">
                      {t.reviews.write_google}
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-cream/50 text-xs font-semibold tracking-widest uppercase mb-4">{f.companyHeading}</h4>
              <ul className="space-y-3">
                {companyLinks.map(({ key, href }) => (
                  <li key={key}>
                    <Link href={href} className="text-cream/80 hover:text-cream text-sm transition-colors">
                      {f.links[key]}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={careersLink.href} className="text-cream/80 hover:text-cream text-sm transition-colors">
                    {careersLink.label}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="max-w-[230px]">
              <h4 className="text-cream/50 text-xs font-semibold tracking-widest uppercase mb-4">{f.newsletter.heading}</h4>
              <p className="text-cream/60 text-sm leading-relaxed mb-3">{f.newsletter.text}</p>
              <NewsletterForm
                placeholder={f.newsletter.placeholder}
                subscribeLabel={t.common.subscribe}
                successMessage={f.newsletter.success}
                errorMessage={t.common.error_generic}
                unavailableMessage={t.serviceUnavailable.formMessage}
              />
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-cream/15 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-cream/50 text-xs">{f.copyright}</p>
          <div className="flex items-center gap-5 text-cream/60 text-xs">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>YouTube</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
