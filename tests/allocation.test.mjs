import test from 'node:test'
import assert from 'node:assert/strict'
import { allocate, blocks, pickingOrder } from '../src/allocation.ts'

test('supplied block and example', () => {
  assert.equal(blocks[4].length, 34)
  assert.deepEqual([1, 2, 3, 4].map(n => [...blocks[4]].filter(c => +c === n).length), [5, 7, 12, 10])
  assert.deepEqual(pickingOrder(2, 6), [2, 2, 1, 2, 2, 1])
})

test('each chore is assigned once, including fewer chores than people', () => {
  for (let n = 2; n <= 4; n++) for (let m = 0; m <= 30; m++) {
    const ranks = Array.from({ length: n }, () => Array.from({ length: m }, (_, i) => i))
    const { piles, turns } = allocate(ranks, Array.from({ length: n }, (_, i) => i + 1))
    assert.deepEqual(piles.flat().sort((a,b) => a-b), ranks[0])
    assert.equal(turns.length, m)
  }
})

// Enumerate partitions, skipping equivalent piles with the same current load.
function fairShare(costs, n) {
  const loads = Array(n).fill(0)
  let best = costs.reduce((a,b) => a+b, 0)
  function visit(i) {
    if (i === costs.length) { best = Math.min(best, Math.max(...loads)); return }
    const seen = new Set()
    for (let j = 0; j < n; j++) {
      if (seen.has(loads[j]) || loads[j] + costs[i] >= best) continue
      seen.add(loads[j])
      loads[j] += costs[i]; visit(i + 1); loads[j] -= costs[i]
    }
  }
  visit(0)
  return best
}

test('random additive costs satisfy the stated bounds', () => {
  let seed = 24681357
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed }
  const ratios = { 2: [4,3], 3: [7,5], 4: [49,34] }
  for (let n = 2; n <= 4; n++) for (let m = 0; m <= 10; m++) for (let trial = 0; trial < 40; trial++) {
    const costs = Array.from({ length: n }, () => Array.from({ length: m }, () => (random() >>> 16) % 9))
    const ranks = costs.map(row => row.map((_, i) => i).sort((a,b) => row[b] - row[a] || a-b))
    const numbers = Array.from({ length: n }, (_, i) => i + 1)
    // Vary the number assignment as well as preferences.
    for (let i = n - 1; i > 0; i--) {
      const j = (random() >>> 16) % (i + 1)
      ;[numbers[i], numbers[j]] = [numbers[j], numbers[i]]
    }
    const { piles } = allocate(ranks, numbers)
    const [num, den] = ratios[n]
    for (let p = 0; p < n; p++) {
      const load = piles[p].reduce((sum, c) => sum + costs[p][c], 0)
      const share = fairShare(costs[p], n)
      assert.ok(den * load <= num * share, JSON.stringify({ n, m, costs, ranks, numbers, piles, person: p, load, share }))
    }
  }
})
