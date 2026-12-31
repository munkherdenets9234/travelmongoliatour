import type { MetadataRoute } from 'next'
import { locales, siteUrl, defaultLocale } from '@/lib/i18n'
import { getAllTours } from '@/lib/data/tours'
import { getAllArticles } from '@/lib/data/journal'
import { getAllPartners } from '@/lib/data/partners'
import { CATEGORY_SLUGS } from '@/lib/data/categories'
import { translatedLocales } from '@/lib/tour-locales.mjs'

const STATIC_ROUTES = [
  '',
  '/tours',
  '/share-a-tour',
  '/rent-a-car',
  '/journal',
  '/airport-transfers',
  '/book',
  '/about-mongolia',
  '/about',
  '/contact',
  '/reviews',
  '/partners',
  '/careers',
  '/careers/guide',
  ...CATEGORY_SLUGS.map((slug) => `/tours/category/${slug}`),
]

// Built per request: the copy made at deploy was not refreshed on Vercel, so new tour translations
// never appeared. The backend data is still cached for 5 minutes.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tours, mnTours, koTours, articles, partners] = await Promise.all([
    getAllTours(defaultLocale),
    getAllTours('mn'),
    getAllTours('ko'),
    getAllArticles(defaultLocale),
    // Partners are optional: the sitemap must still build without them.
    getAllPartners(defaultLocale).catch(() => []),
  ])

  const summaries = (list: typeof tours) => new Map(list.map((t) => [t.slug, t.summary]))
  const mn = summaries(mnTours)
  const ko = summaries(koTours)

  const routes: { path: string; lastModified?: Date; available?: readonly string[] }[] = [
    ...STATIC_ROUTES.map((path) => ({ path })),
    ...tours.map((t) => ({
      path: `/tours/${t.slug}`,
      available: translatedLocales({ en: t.summary, mn: mn.get(t.slug), ko: ko.get(t.slug) }),
    })),
    ...partners.map((p) => ({ path: `/partners/${p.slug}` })),
    ...articles.map((a) => {
      // An article with a missing or malformed date must not break the build:
      // Date#toISOString throws on an invalid Date.
      const modified = new Date(a.date)
      return {
        path: `/journal/${a.slug}`,
        ...(Number.isNaN(modified.getTime()) ? {} : { lastModified: modified }),
      }
    }),
  ]

  const entries: MetadataRoute.Sitemap = []
  for (const { path, lastModified, available = locales } of routes) {
    const languages = Object.fromEntries(available.map((locale) => [locale, `${siteUrl}/${locale}${path}`]))
    for (const locale of available) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.7,
        alternates: { languages },
      })
    }
  }
  return entries
}
