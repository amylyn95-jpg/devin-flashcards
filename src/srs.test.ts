import { describe, expect, it } from 'vitest'
import deckData from './data/deck.json'
import { learnInOrder, meetingFlow } from './sequences'
import {
  dueCards,
  isDue,
  isMastered,
  masteredCards,
  masteryScore,
  newProgress,
  review,
  sectionStats,
  studyStreak,
  toLocalDate,
  weakestCards,
} from './srs'
import type { Deck, ProgressState } from './types'

const deck = deckData as Deck
const now = new Date('2026-08-29T12:00:00Z')

const stateWith = (cards: ProgressState['cards'], history: ProgressState['history'] = []) => ({
  version: 1 as const,
  cards,
  history,
})

describe('deck data', () => {
  it('has cards with the five-part structure', () => {
    expect(deck.cards.length).toBeGreaterThan(50)
    for (const card of deck.cards) {
      expect(card.front.length).toBeGreaterThan(3)
      expect(card.answer.length).toBeGreaterThan(3)
      expect(deck.sections).toContain(card.section)
      expect(card.answer).not.toMatch(/\*\*/)
      expect(card.answer.trim()).not.toMatch(/---$/)
    }
  })

  it('has unique card ids', () => {
    const ids = new Set(deck.cards.map((card) => card.id))
    expect(ids.size).toBe(deck.cards.length)
  })

  it('teaches every non-reframe card with an explanation', () => {
    const missing = deck.cards.filter(
      (card) => card.section !== 'The 10 Reframes' && !card.explanation,
    )
    expect(missing.map((card) => card.id)).toEqual([])
  })

  it('has the eight meeting-flow cards', () => {
    expect(deck.cards.filter((card) => card.section === 'Meeting Flow')).toHaveLength(8)
  })
})

describe('study sequences', () => {
  it('learns in deck order, starting at the first section', () => {
    const ordered = learnInOrder(deck)
    expect(ordered).toHaveLength(deck.cards.length)
    expect(ordered[0].section).toBe(deck.sections[0])
  })

  it('runs the meeting flow from current state onwards', () => {
    const flow = meetingFlow(deck)
    expect(flow).toHaveLength(deck.cards.length)
    expect(flow[0].front).toMatch(/Current state/i)
    expect(flow.slice(0, 8).every((card) => card.section === 'Meeting Flow')).toBe(true)
  })
})

describe('finished cards', () => {
  it('only counts a card as finished once it is answered right repeatedly', () => {
    let progress = review(newProgress(now), 'good', now)
    expect(isMastered(progress)).toBe(false)
    progress = review(progress, 'good', now)
    progress = review(progress, 'good', now)
    expect(isMastered(progress)).toBe(true)
  })

  it('never lists an unseen card as finished', () => {
    expect(masteredCards(deck.cards, stateWith({}))).toEqual([])
  })
})

describe('review scheduling', () => {
  it('schedules a first "good" review one day out', () => {
    const result = review(newProgress(now), 'good', now)
    expect(result.interval).toBe(1)
    expect(result.streak).toBe(1)
    expect(new Date(result.due).getTime()).toBeGreaterThan(now.getTime())
  })

  it('grows the interval as the streak grows', () => {
    let progress = newProgress(now)
    const intervals: number[] = []
    for (let i = 0; i < 4; i += 1) {
      progress = review(progress, 'good', now)
      intervals.push(progress.interval)
    }
    expect(intervals).toEqual([...intervals].sort((a, b) => a - b))
    expect(intervals.at(-1)).toBeGreaterThan(6)
  })

  it('resets the streak and lowers ease when graded again', () => {
    const learned = review(review(newProgress(now), 'good', now), 'good', now)
    const lapsed = review(learned, 'again', now)
    expect(lapsed.streak).toBe(0)
    expect(lapsed.lapses).toBe(1)
    expect(lapsed.ease).toBeLessThan(learned.ease)
    expect(isDue(lapsed, new Date(now.getTime() + 2 * 60 * 1000))).toBe(true)
  })

  it('never lets ease fall below 1.3', () => {
    let progress = newProgress(now)
    for (let i = 0; i < 20; i += 1) progress = review(progress, 'again', now)
    expect(progress.ease).toBeGreaterThanOrEqual(1.3)
  })

  it('treats unseen cards as due', () => {
    expect(isDue(undefined, now)).toBe(true)
    expect(dueCards(deck.cards, stateWith({}), now)).toHaveLength(deck.cards.length)
  })
})

describe('progress analytics', () => {
  it('scores unseen cards at zero and well-known cards highly', () => {
    expect(masteryScore(undefined)).toBe(0)
    let progress = newProgress(now)
    for (let i = 0; i < 4; i += 1) progress = review(progress, 'good', now)
    expect(masteryScore(progress)).toBe(100)
  })

  it('ranks repeatedly missed cards as weakest', () => {
    const [first, second, third] = deck.cards
    const cards: ProgressState['cards'] = {
      [first.id]: { ...newProgress(now), reviews: 4, lapses: 3, streak: 0 },
      [second.id]: { ...newProgress(now), reviews: 4, lapses: 1, streak: 1 },
      [third.id]: { ...newProgress(now), reviews: 4, lapses: 0, streak: 4 },
    }
    const weak = weakestCards(deck.cards, stateWith(cards))
    expect(weak.map((card) => card.id)).toEqual([first.id, second.id])
  })

  it('does not flag a card answered correctly once', () => {
    const [first] = deck.cards
    const cards = { [first.id]: review(newProgress(now), 'good', now) }
    expect(weakestCards(deck.cards, stateWith(cards))).toEqual([])
  })

  it('reports per-section mastery and due counts', () => {
    const stats = sectionStats(deck.cards, stateWith({}), now)
    expect(stats).toHaveLength(deck.sections.length)
    for (const stat of stats) {
      expect(stat.due).toBe(stat.total)
      expect(stat.mastery).toBe(0)
      expect(stat.seen).toBe(0)
    }
  })

  it('counts consecutive study days ending today', () => {
    const day = (offset: number) => {
      const date = new Date(now)
      date.setDate(date.getDate() - offset)
      return { date: toLocalDate(date), reviews: 3 }
    }
    expect(studyStreak(stateWith({}, [day(0), day(1), day(2)]), now)).toBe(3)
    expect(studyStreak(stateWith({}, [day(1), day(2)]), now)).toBe(2)
    expect(studyStreak(stateWith({}, [day(3)]), now)).toBe(0)
    expect(studyStreak(stateWith({}, []), now)).toBe(0)
  })
})
