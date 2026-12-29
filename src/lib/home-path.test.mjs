import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isHomePath } from './home-path.mjs'

test('home page addresses, including "/" which is rewritten to the default locale', () => {
  for (const [path, locale] of [['/', 'en'], ['/en', 'en'], ['/en/', 'en'], ['/mn', 'mn']]) {
    assert.equal(isHomePath(path, locale), true, path)
  }
})

test('other pages are not the home page', () => {
  assert.equal(isHomePath('/en/tours', 'en'), false)
  assert.equal(isHomePath('/mn/tours/category/gobi', 'mn'), false)
})
