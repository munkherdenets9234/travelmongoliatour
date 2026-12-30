import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { tourFaqs } from './tour-faqs.mjs'
import { flattenTranslation, mergeOverrides } from './translations/merge.mjs'
import { planSync } from './translations/sync.mjs'

const item = (n) => ({ question: `Q${n}`, answer: `A${n}` })
const shipped = Object.fromEntries(
  ['en', 'mn', 'ko'].map((l) => [l, JSON.parse(readFileSync(new URL(`../locales/${l}.json`, import.meta.url), 'utf8'))]),
)

test('general questions come before the tour questions', () => {
  assert.deepEqual(tourFaqs([item(1)], [item(2), item(3)]), [item(1), item(2), item(3)])
})

test('a slot with an empty question or answer is hidden', () => {
  const general = [{ question: 'Q', answer: ' ' }, { question: '', answer: 'A' }, item(1)]
  assert.deepEqual(tourFaqs(general, []), [item(1)])
})

test('at most six general questions show', () => {
  assert.equal(tourFaqs([1, 2, 3, 4, 5, 6, 7].map(item), [item(8)]).length, 7)
})

test('nothing to show gives an empty list, including for a tour without the field', () => {
  assert.deepEqual(tourFaqs([], undefined), [])
  assert.deepEqual(tourFaqs(undefined, null), [])
})

test('every language ships the same complete general questions', () => {
  for (const [locale, t] of Object.entries(shipped)) {
    assert.equal(tourFaqs(t.tourDetail.faq_general, []).length, 3, locale)
    assert.ok(t.tourDetail.questions_and_answers, locale)
  }
})

test('questions added on the Translations page reach the site', () => {
  const edited = [...shipped.en.tourDetail.faq_general, item(4)]
  const merged = mergeOverrides(shipped.en, { tourDetail: { faq_general: edited } })
  assert.deepEqual(tourFaqs(merged.tourDetail.faq_general, []).at(-1), item(4))
})

test('translation sync adds the questions and later keeps an edited list', () => {
  const values = Object.fromEntries(
    Object.entries(shipped).map(([l, t]) => [l, flattenTranslation(t).tourDetail.faq_general]),
  )
  const entry = { path: 'faq_general', values, base: values }
  const first = planSync([], [entry]).entries
  assert.deepEqual(first[0].values, values)

  first[0].values.en = [item(1)]
  assert.deepEqual(planSync(first, [entry]).entries[0].values.en, [item(1)])
})
