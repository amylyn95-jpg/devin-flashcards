import type { ProgressState } from './types'
import { toLocalDate } from './srs'

const KEY = 'devin-flashcards.progress.v1'

export function emptyState(): ProgressState {
  return { version: 1, cards: {}, history: [] }
}

export function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyState()
    const parsed = JSON.parse(raw) as ProgressState
    if (parsed.version !== 1 || typeof parsed.cards !== 'object') return emptyState()
    return { version: 1, cards: parsed.cards ?? {}, history: parsed.history ?? [] }
  } catch {
    return emptyState()
  }
}

export function saveState(state: ProgressState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage full or blocked (private browsing): studying still works for the session.
  }
}

export function recordStudyDay(history: ProgressState['history'], now = new Date()) {
  const today = toLocalDate(now)
  const existing = history.find((day) => day.date === today)
  if (existing) {
    return history.map((day) => (day.date === today ? { ...day, reviews: day.reviews + 1 } : day))
  }
  return [...history, { date: today, reviews: 1 }].slice(-365)
}
