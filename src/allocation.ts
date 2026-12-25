export const blocks: Record<number, string> = {
  2: '122',
  3: '12332',
  4: '1234432134234312344321343243142343',
}

export function pickingOrder(n: number, m: number): number[] {
  if (!blocks[n] || !Number.isInteger(m) || m < 0) throw new Error('Invalid size')
  const block = blocks[n]
  return Array.from({ length: m }, (_, i) => Number(block[i % block.length])).reverse()
}

// Rankings run from most to least disliked. Chore indices distinguish duplicates.
export function allocate(rankings: number[][], numbers: number[]) {
  const n = rankings.length, m = rankings[0].length
  const order = pickingOrder(n, m)
  const remaining = new Set(Array.from({ length: m }, (_, i) => i))
  const turns = order.map(number => {
    const person = numbers.indexOf(number)
    const chore = [...rankings[person]].reverse().find(i => remaining.has(i))!
    remaining.delete(chore)
    return { person, chore }
  })
  return { turns, piles: rankings.map((_, person) => turns.filter(t => t.person === person).map(t => t.chore)) }
}

export function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
