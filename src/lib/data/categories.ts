import { CATEGORY_SLUGS, matchesCategory, type CategorySlug } from './category-match.mjs'

export { CATEGORY_SLUGS, matchesCategory, type CategorySlug }

export function isCategorySlug(value: string): value is CategorySlug {
  return (CATEGORY_SLUGS as string[]).includes(value)
}

/** Hero picture and related journal articles for each category page. */
export const CATEGORY_CONTENT: Record<CategorySlug, { image: string; articles: string[] }> = {
  gobi: { image: '/images/gobi.jpg', articles: ['gobi-desert-tour-what-to-see-and-when-to-go'] },
  'khovsgol-reindeer': {
    image: '/images/khuvsgul.jpg',
    articles: [
      'visiting-mongolia-s-reindeer-herders-and-lake-khovsgol',
      'north-mongolia-in-summer-lake-khovsgol-and-the-road-there',
    ],
  },
  'horse-trekking': { image: '/images/terelj.jpg', articles: [] },
  naadam: {
    image: '/images/naadam-1.jpg',
    articles: ['naadam-festival-2027-dates-events-and-how-to-attend', 'inside-the-naadam-festival'],
  },
  'day-tours': { image: '/images/hero.jpg', articles: [] },
}
