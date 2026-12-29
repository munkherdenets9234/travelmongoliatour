// Decides which tours belong on a category page. Matching uses titles and itinerary day
// titles because the region field in the tour data is free text and not consistent.

/** @typedef {{ title: string, slug: string, days: number, itinerary: { title: string }[] }} MatchableTour */

const MATCHERS = {
  gobi: (t) => /gobi/i.test(name(t).replace(/mini[\s-]*gobi/gi, '')),
  'khovsgol-reindeer': (t) => /kh[ouö]vs|reindeer|taiga/i.test(name(t)),
  'horse-trekking': (t) =>
    /horseback|saddle|horse[\s-]*(trek|rid)/i.test([name(t), ...t.itinerary.map((d) => d.title)].join(' ')),
  naadam: (t) => /naadam/i.test(name(t)),
  'day-tours': (t) => t.days === 1,
}

const name = (t) => `${t.title} ${t.slug}`

/** @typedef {keyof typeof MATCHERS} CategorySlug */

export const CATEGORY_SLUGS = /** @type {CategorySlug[]} */ (Object.keys(MATCHERS))

/**
 * @param {MatchableTour} tour
 * @param {string} category
 */
export function matchesCategory(tour, category) {
  return Object.hasOwn(MATCHERS, category) && MATCHERS[/** @type {CategorySlug} */ (category)](tour)
}
