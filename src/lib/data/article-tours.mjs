// The tours each journal article is about, in the order shown under the article.
const ARTICLE_TOURS = {
  'inside-the-naadam-festival': ['naadam-festival'],
  'naadam-festival-2027-dates-events-and-how-to-attend': ['naadam-festival'],
  'winter-with-mongolia-s-eagle-hunters-what-to-expect-in-2027': [
    'eagle-hunting-stay-in-western-mongolia-7-day-winter-tour',
    'eagle-hunters-of-the-altai',
  ],
  'golden-eagle-festival-2027-in-mongolia-dates-and-how-to-go': [
    'golden-eagle-festival-expedition-24-day-tour',
    'eagle-hunters-of-the-altai',
  ],
  'gobi-desert-tour-what-to-see-and-when-to-go': ['tsagaan-suvarga-yol-valley-kharkhorin-6-day-gobi-route'],
  'visiting-mongolia-s-reindeer-herders-and-lake-khovsgol': [
    'ugii-nuur-khovsgol-the-reindeer-community-9-day-taiga-journey',
    'winter-reindeer-taiga-and-lake-khuvsgul-10-day-tour',
  ],
  'north-mongolia-in-summer-lake-khovsgol-and-the-road-there': ['north-mongolia-and-lake-khuvsgul-9-day-tour'],
}

/**
 * @template {{ slug: string }} T
 * @param {string} article
 * @param {T[]} tours
 * @returns {T[]}
 */
export function toursForArticle(article, tours) {
  const slugs = Object.hasOwn(ARTICLE_TOURS, article) ? ARTICLE_TOURS[article] : []
  return slugs.flatMap((slug) => tours.filter((tour) => tour.slug === slug))
}
