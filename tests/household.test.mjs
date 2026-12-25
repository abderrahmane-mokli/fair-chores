import test from 'node:test'
import assert from 'node:assert/strict'
import { nameErrors, updateNames } from '../src/household.ts'

const ranked = () => ({
  names: ['Alex', 'Sam'], rankNames: ['Alex', 'Sam'],
  ranks: [[1, 0], [0, 1]], numbers: [2, 1],
})

test('replacing a name clears rankings and numbers', () => {
  const state = ranked()
  const updated = updateNames(state, ['Alex', 'Jo'])
  assert.deepEqual(updated, { names: ['Alex', 'Jo'], rankNames: [], ranks: [], numbers: [] })
  assert.deepEqual(state, ranked())
})

test('compare against ranking owners even after draft add/remove', () => {
  const state = ranked()
  state.names = ['Alex', 'Jo'] // A form may already have changed its temporary names.
  assert.deepEqual(updateNames(state, state.names).ranks, [])
  assert.deepEqual(updateNames(ranked(), ['Alex']).numbers, [])
  assert.deepEqual(updateNames(ranked(), ['Alex', 'Sam', 'Jo']).ranks, [])
})

test('unchanged names retain rankings and whitespace-only names fail', () => {
  assert.deepEqual(updateNames(ranked(), [' Alex ', 'Sam']).ranks, ranked().ranks)
  assert.deepEqual(nameErrors(['Alex', '   ', '']), ['', 'Enter a name for this person.', 'Enter a name for this person.'])
  assert.throws(() => updateNames(ranked(), ['Alex', '   ']))
})
