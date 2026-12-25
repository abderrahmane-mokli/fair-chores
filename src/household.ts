export type Household = { names: string[]; ranks: number[][]; numbers: number[]; rankNames: string[] }

export function nameErrors(names: string[]): string[] {
  return names.map(name => name.trim() ? '' : 'Enter a name for this person.')
}

export function updateNames<T extends Household>(state: T, names: string[]): T {
  const clean = names.map(name => name.trim())
  if (nameErrors(clean).some(Boolean)) throw new Error('Names cannot be blank')
  const unchanged = clean.length === state.rankNames.length && clean.every((name, i) => name === state.rankNames[i])
  return { ...state, names: clean, ...(unchanged ? {} : { ranks: [], numbers: [], rankNames: [] }) }
}
