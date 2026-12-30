import { siteUrl, locales, defaultLocale } from './i18n'
import type { Tour } from './data/tours'
import { indexedLocale } from './tour-locales.mjs'

// A page's own `alternates` replaces the layout's whole object, so every page has to state its
// language versions along with its canonical URL.
// `available` lists the languages the page really has; any other language points to English.
export function pageAlternates(locale: string, path: string, query = '', available: readonly string[] = locales) {
  const url = (l: string) => `/${l}${path}${query}`
  return {
    canonical: url(indexedLocale(locale, available)),
    languages: {
      ...Object.fromEntries(available.map((l) => [l, url(l)])),
      'x-default': url(defaultLocale),
    },
  }
}

const TITLE_MAX = 60
const DESCRIPTION_MAX = 155

// Adds the brand only when the result still fits in a search result line.
export function pageTitle(title: string) {
  const full = `${title} | E & S Discovery`
  return full.length <= TITLE_MAX ? full : title
}

export function metaDescription(text: string | undefined) {
  const flat = (text ?? '').replace(/\s+/g, ' ').trim()
  if (flat.length <= DESCRIPTION_MAX) return flat
  const cut = flat.slice(0, DESCRIPTION_MAX - 1)
  const space = cut.lastIndexOf(' ')
  return `${(space > DESCRIPTION_MAX / 2 ? cut.slice(0, space) : cut).replace(/[\s,.;:—–-]+$/, '')}…`
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'E and S Discovery Mongolia',
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/logo.png`,
    description:
      'Mongolian-owned and staffed tour operator running small-group and tailor-made journeys across Mongolia since 2017.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Seoul Street',
      addressLocality: 'Ulaanbaatar',
      addressCountry: 'MN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+976-9400-6739',
      email: 'info@travel-mongolia-tour.com',
      contactType: 'customer service',
    },
  }
}

export function tourSchema(tour: Tour, locale: string) {
  const url = `${siteUrl}/${locale}/tours/${tour.slug}`
  const images = (tour.gallery.length > 0 ? tour.gallery : [tour.image]).filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    description: tour.summary,
    url,
    image: images,
    touristType: tour.type,
    itinerary: {
      '@type': 'ItemList',
      itemListElement: tour.itinerary.map((day) => ({
        '@type': 'ListItem',
        position: day.day,
        item: {
          '@type': 'TouristAttraction',
          name: day.title,
          description: day.description,
        },
      })),
    },
    offers: {
      '@type': 'Offer',
      price: tour.price,
      priceCurrency: 'USD',
      url,
      availability: 'https://schema.org/InStock',
    },
    provider: {
      '@type': 'TravelAgency',
      name: 'E and S Discovery Mongolia',
      url: siteUrl,
    },
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
