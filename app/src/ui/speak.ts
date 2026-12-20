import { kana } from '../core/furigana'

export function speak(markup: string, rate = 0.9) {
  if (!('speechSynthesis' in window)) return
  speechSynthesis.cancel()
  const unambiguousReading = kana(markup).replace(/[＿]/g, '')
  const u = new SpeechSynthesisUtterance(unambiguousReading)
  u.lang = 'ja-JP'
  u.rate = rate
  const voice = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith('ja'))
  if (voice) u.voice = voice
  speechSynthesis.speak(u)
}
