import type { MetadataRoute } from 'next'
import { locales, siteUrl, defaultLocale } from '@/lib/i18n'
import { getAllTours } from '@/lib/data/tours'
import { getAllArticles } from '@/lib/data/journal'
import { getAllPartners } from '@/lib/data/partners'
import { CATEGORY_SLUGS } from '@/lib/data/categories'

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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tours, articles, partners] = await Promise.all([
    getAllTours(defaultLocale),
    getAllArticles(defaultLocale),
    // Partners are optional: the sitemap must still build without them.
    getAllPartners(defaultLocale).catch(() => []),
  ])

  const routes: { path: string; lastModified?: Date }[] = [
    ...STATIC_ROUTES.map((path) => ({ path })),
    ...tours.map((t) => ({ path: `/tours/${t.slug}` })),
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
  for (const { path, lastModified } of routes) {
    const languages = Object.fromEntries(locales.map((locale) => [locale, `${siteUrl}/${locale}${path}`]))
    for (const locale of locales) {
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
