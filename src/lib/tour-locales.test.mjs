import { test } from 'node:test'
import assert from 'node:assert/strict'
import { indexedLocale, translatedLocales } from './tour-locales.mjs'

test('a language counts only when its text is written in that language', () => {
  assert.deepEqual(translatedLocales({ en: 'Cross the Gobi.', mn: 'Говийг туулна.', ko: '고비를 건넙니다.' }), ['en', 'mn', 'ko'])
})

test('English fallback text is not a translation', () => {
  assert.deepEqual(translatedLocales({ en: 'Cross the Gobi.', mn: 'Cross the Gobi.', ko: 'Cross the Gobi.' }), ['en'])
})

test('missing or empty text leaves only English', () => {
  assert.deepEqual(translatedLocales({ en: 'Cross the Gobi.', mn: '', ko: undefined }), ['en'])
})

test('an untranslated language is indexed under English', () => {
  assert.equal(indexedLocale('ko', ['en', 'mn']), 'en')
  assert.equal(indexedLocale('mn', ['en', 'mn']), 'mn')
})
