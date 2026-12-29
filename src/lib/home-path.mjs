// "/" is rewritten to the default locale (next.config.ts). The server renders it as "/en" but
// the browser still sees "/", so both must count as home or the header keeps the wrong colours.

/**
 * @param {string} pathname
 * @param {string} locale
 */
export function isHomePath(pathname, locale) {
  return pathname === '/' || pathname === `/${locale}` || pathname === `/${locale}/`
}
