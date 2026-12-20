import { afterEach, expect, test, vi } from 'vitest'
import { empty } from '../core/progress'
import { load, parseSaved, save } from './store'

const card = { reps: 2, ease: 2.5, interval: 3, due: 9 }

afterEach(() => vi.unstubAllGlobals())

test('old saves gain new fields, lose retired ones, and keep words no longer in the content', () => {
  const { progress } = parseSaved(JSON.stringify({ progress: { xp: 5, words: { retiredword: card }, stars: { ch1: 3 } } }))
  expect(progress).toEqual({ ...empty(), xp: 5, words: { retiredword: card } })
})

test('rejects data that is not a save', () => {
  expect(() => parseSaved('{}')).toThrow()
})

test('blocked storage falls back to fresh progress without throwing', () => {
  const blocked = () => {
    throw new Error('blocked')
  }
  vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked })
  expect(() => save(load())).not.toThrow()
  expect(load().progress).toEqual(empty())
})
