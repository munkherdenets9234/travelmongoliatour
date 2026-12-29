import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CATEGORY_SLUGS, matchesCategory } from './category-match.mjs'

const tour = (title, days = 5, itinerary = []) => ({ title, slug: '', days, itinerary: itinerary.map((t) => ({ title: t })) })

test('lists the five categories', () => {
  assert.deepEqual(CATEGORY_SLUGS, ['gobi', 'khovsgol-reindeer', 'horse-trekking', 'naadam', 'day-tours'])
})

test('gobi matches the Gobi but not the Mini Gobi dunes', () => {
  assert.equal(matchesCategory(tour('Gobi, Central and North Mongolia'), 'gobi'), true)
  assert.equal(matchesCategory(tour('Terelj, Mini Gobi & Khustai'), 'gobi'), false)
})

test('khovsgol-reindeer matches any spelling of the lake, reindeer and taiga', () => {
  for (const title of ['Lake Khövsgöl', 'Lake Khuvsgul', 'Khovsgol loop', 'Reindeer people', 'Into the Taiga']) {
    assert.equal(matchesCategory(tour(title), 'khovsgol-reindeer'), true, title)
  }
})

test('horse-trekking matches riding trips, not wild horse viewing', () => {
  assert.equal(matchesCategory(tour('Eight Lakes by Horseback'), 'horse-trekking'), true)
  assert.equal(matchesCategory(tour('Saddle Through Terelj'), 'horse-trekking'), true)
  assert.equal(matchesCategory(tour('Taiga journey', 9, ['Horse Trek to the Taiga']), 'horse-trekking'), true)
  assert.equal(matchesCategory(tour('Wild Horses & Granite Peaks'), 'horse-trekking'), false)
})

test('naadam and day-tours', () => {
  assert.equal(matchesCategory(tour('Naadam Festival'), 'naadam'), true)
  assert.equal(matchesCategory(tour('City Day Tour', 1), 'day-tours'), true)
  assert.equal(matchesCategory(tour('Two days', 2), 'day-tours'), false)
})

test('unknown category matches nothing', () => {
  assert.equal(matchesCategory(tour('Gobi'), 'nope'), false)
})
