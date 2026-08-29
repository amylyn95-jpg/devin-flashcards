import { useMemo } from 'react'
import type { Session } from '../App'
import { dueCards, masteryScore, sectionStats, studyStreak, weakestCards } from '../srs'
import type { Deck, ProgressState } from '../types'

type Props = {
  deck: Deck
  state: ProgressState
  dueCount: number
  weakCount: number
  onStart: (session: Session) => void
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function HomeView({ deck, state, dueCount, weakCount, onStart }: Props) {
  const stats = useMemo(() => sectionStats(deck.cards, state), [deck, state])
  const overall = useMemo(() => {
    if (deck.cards.length === 0) return 0
    return Math.round(
      deck.cards.reduce((sum, card) => sum + masteryScore(state.cards[card.id]), 0) /
        deck.cards.length,
    )
  }, [deck, state])
  const streak = useMemo(() => studyStreak(state), [state])
  const seen = deck.cards.filter((card) => (state.cards[card.id]?.reviews ?? 0) > 0).length

  return (
    <div className="stack">
      <section className="hero">
        <div className="hero-stats">
          <div>
            <span className="stat-value">{overall}%</span>
            <span className="stat-label">Overall mastery</span>
          </div>
          <div>
            <span className="stat-value">{dueCount}</span>
            <span className="stat-label">Cards due</span>
          </div>
          <div>
            <span className="stat-value">
              {seen}/{deck.cards.length}
            </span>
            <span className="stat-label">Cards seen</span>
          </div>
          <div>
            <span className="stat-value">{streak}</span>
            <span className="stat-label">Day streak</span>
          </div>
        </div>
      </section>

      <section className="stack">
        <h2>Start studying</h2>
        <button
          type="button"
          className="primary big"
          disabled={dueCount === 0}
          onClick={() =>
            onStart({ label: 'Due review', cards: shuffle(dueCards(deck.cards, state)) })
          }
        >
          Review {dueCount} due card{dueCount === 1 ? '' : 's'}
        </button>
        <div className="row">
          <button
            type="button"
            className="secondary"
            disabled={weakCount === 0}
            onClick={() =>
              onStart({ label: 'Weakest cards', cards: weakestCards(deck.cards, state, 15) })
            }
          >
            Weakest {weakCount} cards
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() =>
              onStart({ label: 'Quick 10', cards: shuffle(deck.cards).slice(0, 10) })
            }
          >
            Quick 10 (random)
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() =>
              onStart({
                label: 'The 10 Reframes',
                cards: deck.cards.filter((card) => card.section === 'The 10 Reframes'),
              })
            }
          >
            The 10 Reframes
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => onStart({ label: 'Whole deck', cards: shuffle(deck.cards) })}
          >
            Cram whole deck
          </button>
        </div>
      </section>

      <section className="stack">
        <h2>By section</h2>
        <ul className="section-list">
          {stats.map((stat) => (
            <li key={stat.section}>
              <button
                type="button"
                className="section-row"
                onClick={() =>
                  onStart({
                    label: stat.section,
                    cards: deck.cards.filter((card) => card.section === stat.section),
                  })
                }
              >
                <span className="section-name">{stat.section}</span>
                <span className="bar">
                  <span className="bar-fill" style={{ width: `${stat.mastery}%` }} />
                </span>
                <span className="section-meta">
                  {stat.mastery}% · {stat.due} due · {stat.total} cards
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
