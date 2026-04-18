import { describe, it, expect } from 'vitest'
import { merge } from '../merge'


function isAscending(arr: number[]): boolean {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false
  }
  return true
}

describe('merge(collection_1, collection_2, collection_3)', () => {

  it('merges three arrays correctly', () => {
    // c1 descending: [9, 7, 5]
    // c2 ascending : [1, 3]
    // c3 ascending : [2, 4, 6]
    const result = merge([9, 7, 5], [1, 3], [2, 4, 6])
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 9])
    expect(isAscending(result)).toBe(true)
  })

  // ── Duplicate values ────────────────────────────────────────────────────

  it('handles duplicate values across all three arrays', () => {
    // c1 desc: [5, 3, 1]
    // c2 asc : [1, 3, 5]
    // c3 asc : [1, 3, 5]
    const result = merge([5, 3, 1], [1, 3, 5], [1, 3, 5])
    expect(result).toEqual([1, 1, 1, 3, 3, 3, 5, 5, 5])
    expect(isAscending(result)).toBe(true)
  })

  // ── Empty arrays ────────────────────────────────────────────────────────

  it('returns empty array when all three arrays are empty', () => {
    const result = merge([], [], [])
    expect(result).toEqual([])
  })

  // ── Negative numbers ────────────────────────────────────────────────────

  it('handles negative numbers', () => {
    // c1 desc: [0, -3, -7]
    // c2 asc : [-5, -1, 2]
    // c3 asc : [-4, 1, 6]
    const result = merge([0, -3, -7], [-5, -1, 2], [-4, 1, 6])
    expect(result).toEqual([-7, -5, -4, -3, -1, 0, 1, 2, 6])
    expect(isAscending(result)).toBe(true)
  })
})
