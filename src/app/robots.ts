import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/i18n'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      // Meta AI-training crawler: heavy crawl, drives up transfer cost.
      { userAgent: 'meta-externalagent', disallow: '/' },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
