import { describe, expect, it } from 'vitest'
import { filterByCategory } from '../features'

const items = [
  { id: '1', name: 'Nasi Lemak', category: 'Rice' },
  { id: '2', name: 'Mee Goreng', category: 'Noodles' },
  { id: '3', name: 'Chicken Rice', category: 'Rice' },
]

describe('filterByCategory', () => {
  it('returns only items in the selected category', () => {
    expect(filterByCategory(items, 'Rice')).toEqual([items[0], items[2]])
  })

  it('returns all items when All is selected', () => {
    expect(filterByCategory(items, 'All')).toEqual(items)
  })

  it('returns an empty list for an unknown category', () => {
    expect(filterByCategory(items, 'Desserts')).toEqual([])
  })
})