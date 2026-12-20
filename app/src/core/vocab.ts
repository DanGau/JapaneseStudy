import { shuffle } from './rng'

export type WordCard = { ease: number; interval: number; reps: number; lapses: number; due: number }

export type Session = { queue: string[]; first: Record<string, boolean>; misses: Record<string, number> }

export const MISS_LIMIT = 4

const MIN_EASE = 1.3
const START_EASE = 2.5

export function sm2(card: WordCard | undefined, knew: boolean, day: number): WordCard {
  const c = card ?? { ease: START_EASE, interval: 0, reps: 0, lapses: 0, due: day }
  if (!knew) return { ...c, reps: 0, interval: 0, lapses: c.lapses + 1, ease: Math.max(MIN_EASE, c.ease - 0.2), due: day + 1 }
  const reps = c.reps + 1
  const interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(c.interval * c.ease)
  return { ...c, reps, interval, ease: c.ease + 0.1, due: day + interval }
}

export type Limits = { size: number; words: number; phrases: number }

export function startSession(ids: string[], cards: Record<string, WordCard>, day: number, limits: Limits, isPhrase: (id: string) => boolean, seed: number): Session {
  const unseen = ids.filter((id) => !cards[id])
  const fresh = [...unseen.filter(isPhrase).slice(0, limits.phrases), ...unseen.filter((id) => !isPhrase(id)).slice(0, limits.words)]
  const due = ids.filter((id) => cards[id] && cards[id].due <= day).sort((a, b) => cards[a].due - cards[b].due).slice(0, limits.size - fresh.length)
  return { queue: shuffle([...due, ...fresh], seed), first: {}, misses: {} }
}

export function answer(s: Session, knew: boolean): Session {
  const [id, ...rest] = s.queue
  const first = id in s.first ? s.first : { ...s.first, [id]: knew }
  const misses = knew ? s.misses : { ...s.misses, [id]: (s.misses[id] ?? 0) + 1 }
  return { queue: knew || misses[id] >= MISS_LIMIT ? rest : [...rest, id], first, misses }
}

export const hardIn = (s: Session) => Object.keys(s.misses).filter((id) => s.misses[id] >= MISS_LIMIT)

export const grade = (cards: Record<string, WordCard>, s: Session, day: number): Record<string, WordCard> => ({
  ...cards,
  ...Object.fromEntries(Object.entries(s.first).map(([id, knew]) => [id, sm2(cards[id], knew, day)])),
})

export const strength = (c: WordCard | undefined): 'new' | 'learning' | 'known' | 'learned' =>
  !c ? 'new' : c.interval >= 21 ? 'learned' : c.reps > 0 ? 'known' : 'learning'
