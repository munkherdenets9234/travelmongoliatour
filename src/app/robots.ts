import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/i18n'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      // Meta AI-training and AI-search crawlers: heavy crawl, drives up transfer cost.
      { userAgent: ['meta-externalagent', 'meta-webindexer'], disallow: '/' },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
