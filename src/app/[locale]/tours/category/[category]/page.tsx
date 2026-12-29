import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllTours } from '@/lib/data/tours'
import { getAllArticles } from '@/lib/data/journal'
import { CATEGORY_CONTENT, isCategorySlug, matchesCategory } from '@/lib/data/categories'
import { isValidLocale } from '@/lib/i18n'
import { getTranslation } from '@/lib/translations/server'
import { pageAlternates, pageTitle, metaDescription } from '@/lib/seo'
import JourneyCard from '@/components/ui/JourneyCard'

interface Props {
  params: Promise<{ locale: string; category: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params
  if (!isValidLocale(locale) || !isCategorySlug(category)) return {}
  const text = (await getTranslation(locale)).categoryPages.items[category]
  return {
    title: pageTitle(text.title),
    description: metaDescription(text.intro),
    alternates: pageAlternates(locale, `/tours/category/${category}`),
  }
}

export default async function CategoryPage({ params }: Props) {
  const { locale, category } = await params
  if (!isValidLocale(locale) || !isCategorySlug(category)) notFound()

  const content = CATEGORY_CONTENT[category]
  const [tr, allTours, allArticles] = await Promise.all([
    getTranslation(locale),
    getAllTours(locale),
    // Articles are extra reading: the page must still render without them.
    getAllArticles(locale).catch(() => []),
  ])
  const text = tr.categoryPages.items[category]
  const tours = allTours.filter((tour) => matchesCategory(tour, category))
  const articles = content.articles.flatMap((slug) => allArticles.filter((a) => a.slug === slug))

  return (
    <>
      <section className="relative h-[360px]">
        <Image src={content.image} alt={text.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/10" />
        <div className="relative z-10 h-full flex flex-col justify-center container mx-auto px-6 sm:px-14">
          <Link href={`/${locale}/tours`} className="text-cream/85 text-xs font-semibold tracking-[0.24em] uppercase">
            {tr.categoryPages.all_tours}
          </Link>
          <h1 className="text-cream text-5xl mt-4 max-w-2xl">{text.title}</h1>
        </div>
      </section>

      <div className="container mx-auto px-6 sm:px-14 py-10">
        <p className="max-w-2xl text-brown leading-relaxed">{text.intro}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {tours.map((tour) => (
            <JourneyCard
              key={tour.slug}
              item={{ id: tour.slug, days: tour.days, title: tour.title, description: tour.summary, badge: `${tour.region} · ${tour.type}`, image: tour.image }}
              daysLabel={tr.journeys.days_label}
              price={`$${tour.price.toLocaleString()}`}
              href={`/${locale}/tours/${tour.slug}`}
            />
          ))}
        </div>
        {tours.length === 0 && <p className="text-warm-gray">{tr.toursPage.empty}</p>}

        {articles.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-display">{tr.categoryPages.related_reading}</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/${locale}/journal/${a.slug}`} className="text-olive underline underline-offset-4">
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  )
}
