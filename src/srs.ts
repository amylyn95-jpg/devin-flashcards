import type { Card, CardProgress, Grade, ProgressState } from './types'

const DAY_MS = 24 * 60 * 60 * 1000

export const GRADE_QUALITY: Record<Grade, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
}

export function newProgress(now = new Date()): CardProgress {
  return {
    ease: 2.5,
    interval: 0,
    streak: 0,
    reviews: 0,
    lapses: 0,
    due: now.toISOString(),
    lastReviewed: null,
    lastGrade: null,
  }
}

/** SM-2, with a sub-day interval for cards graded "again" so they come back in the same session. */
export function review(previous: CardProgress, grade: Grade, now = new Date()): CardProgress {
  const quality = GRADE_QUALITY[grade]
  const ease = Math.max(1.3, previous.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))

  if (grade === 'again') {
    return {
      ...previous,
      ease,
      interval: 0,
      streak: 0,
      reviews: previous.reviews + 1,
      lapses: previous.lapses + 1,
      due: new Date(now.getTime() + 60 * 1000).toISOString(),
      lastReviewed: now.toISOString(),
      lastGrade: grade,
    }
  }

  const streak = previous.streak + 1
  let interval: number
  if (streak === 1) interval = grade === 'easy' ? 3 : 1
  else if (streak === 2) interval = grade === 'hard' ? 3 : 6
  else interval = Math.round(previous.interval * ease * (grade === 'hard' ? 0.6 : 1))
  interval = Math.max(1, interval)

  return {
    ease,
    interval,
    streak,
    reviews: previous.reviews + 1,
    lapses: previous.lapses,
    due: new Date(now.getTime() + interval * DAY_MS).toISOString(),
    lastReviewed: now.toISOString(),
    lastGrade: grade,
  }
}

export function isDue(progress: CardProgress | undefined, now = new Date()): boolean {
  if (!progress) return true
  return new Date(progress.due).getTime() <= now.getTime()
}

/** 0-100. Combines streak length and lapse rate; unseen cards score 0. */
export function masteryScore(progress: CardProgress | undefined): number {
  if (!progress || progress.reviews === 0) return 0
  const streakScore = Math.min(progress.streak, 4) / 4
  const accuracy = (progress.reviews - progress.lapses) / progress.reviews
  return Math.round((streakScore * 0.6 + accuracy * 0.4) * 100)
}

/** Answered right at least twice in a row and scoring well: safe to call "finished". */
export const MASTERY_THRESHOLD = 80

export function isMastered(progress: CardProgress | undefined): boolean {
  return masteryScore(progress) >= MASTERY_THRESHOLD
}

export function masteredCards(cards: Card[], state: ProgressState): Card[] {
  return cards.filter((card) => isMastered(state.cards[card.id]))
}

export type SectionStat = {
  section: string
  total: number
  seen: number
  due: number
  mastered: number
  mastery: number
}

export function sectionStats(cards: Card[], state: ProgressState, now = new Date()): SectionStat[] {
  const bySection = new Map<string, Card[]>()
  for (const card of cards) {
    const list = bySection.get(card.section) ?? []
    list.push(card)
    bySection.set(card.section, list)
  }
  return [...bySection.entries()].map(([section, sectionCards]) => {
    const seen = sectionCards.filter((card) => (state.cards[card.id]?.reviews ?? 0) > 0)
    const mastery = sectionCards.length
      ? Math.round(
          sectionCards.reduce((sum, card) => sum + masteryScore(state.cards[card.id]), 0) /
            sectionCards.length,
        )
      : 0
    return {
      section,
      total: sectionCards.length,
      seen: seen.length,
      due: sectionCards.filter((card) => isDue(state.cards[card.id], now)).length,
      mastered: sectionCards.filter((card) => isMastered(state.cards[card.id])).length,
      mastery,
    }
  })
}

/**
 * Cards you keep getting wrong: anything you have missed, plus cards still scoring low after a
 * couple of reviews. A single correct answer is not enough evidence to call a card weak.
 */
export function weakestCards(cards: Card[], state: ProgressState, limit = 10): Card[] {
  return cards
    .filter((card) => (state.cards[card.id]?.reviews ?? 0) > 0)
    .map((card) => ({ card, progress: state.cards[card.id] }))
    .filter(
      ({ progress }) =>
        progress.lapses > 0 || (progress.reviews >= 2 && masteryScore(progress) < 60),
    )
    .sort((a, b) => {
      const byLapses = b.progress.lapses - a.progress.lapses
      if (byLapses !== 0) return byLapses
      return masteryScore(a.progress) - masteryScore(b.progress)
    })
    .slice(0, limit)
    .map(({ card }) => card)
}

export function dueCards(cards: Card[], state: ProgressState, now = new Date()): Card[] {
  return cards.filter((card) => isDue(state.cards[card.id], now))
}

export function studyStreak(state: ProgressState, now = new Date()): number {
  const dates = new Set(state.history.filter((day) => day.reviews > 0).map((day) => day.date))
  let streak = 0
  const cursor = new Date(now)
  // Today only breaks the streak once yesterday is also missing.
  if (!dates.has(toLocalDate(cursor))) cursor.setDate(cursor.getDate() - 1)
  while (dates.has(toLocalDate(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function toLocalDate(date: Date): string {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}
