import { test } from 'node:test'
import assert from 'node:assert/strict'
import { toursForArticle } from './article-tours.mjs'

const tours = [{ slug: 'naadam-festival' }, { slug: 'eagle-hunters-of-the-altai' }, { slug: 'other' }]

test('an article links the tours it is about', () => {
  assert.deepEqual(toursForArticle('inside-the-naadam-festival', tours), [{ slug: 'naadam-festival' }])
})

test('a tour that no longer exists is left out', () => {
  assert.deepEqual(toursForArticle('winter-with-mongolia-s-eagle-hunters-what-to-expect-in-2027', tours), [
    { slug: 'eagle-hunters-of-the-altai' },
  ])
})

test('an article without tours, or an unknown one, links nothing', () => {
  assert.deepEqual(toursForArticle('10-things-about-nomads', tours), [])
  assert.deepEqual(toursForArticle('constructor', tours), [])
})
