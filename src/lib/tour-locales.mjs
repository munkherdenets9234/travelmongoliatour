// The backend answers an untranslated tour with its English text, so /ko and /mn would be
// copies of /en. A language counts as translated only when the text uses its script.
const SCRIPTS = { mn: /[А-Яа-яЁёӨөҮү]/, ko: /[가-힣]/ }

/**
 * @param {{ en?: string, mn?: string, ko?: string }} texts the same tour text as served per language
 * @returns {('en' | 'mn' | 'ko')[]}
 */
export function translatedLocales(texts) {
  return ['en', ...(/** @type {('mn' | 'ko')[]} */ (['mn', 'ko']).filter((l) => SCRIPTS[l].test(texts[l] ?? '')))]
}

/**
 * The language whose address search engines should keep for this page.
 * @param {string} locale
 * @param {readonly string[]} available
 */
export function indexedLocale(locale, available) {
  return available.includes(locale) ? locale : 'en'
}
