import { useMemo } from 'react'
import type { Session } from '../App'
import { learnInOrder, meetingFlow, shuffle } from '../sequences'
import { dueCards, isMastered, masteryScore, sectionStats, studyStreak, weakestCards } from '../srs'
import type { Deck, ProgressState } from '../types'

type Props = {
  deck: Deck
  state: ProgressState
  dueCount: number
  weakCount: number
  onStart: (session: Session) => void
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

  const finished = useMemo(
    () => deck.cards.filter((card) => isMastered(state.cards[card.id])),
    [deck, state],
  )
  // Deck order, not weakest-first: the list should not reshuffle under you as you grade cards.
  const remaining = useMemo(
    () =>
      deck.sections
        .flatMap((section) => stats.filter((stat) => stat.section === section))
        .filter((stat) => stat.mastered < stat.total),
    [deck, stats],
  )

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
            onClick={() => onStart({ label: 'Learn in order', cards: learnInOrder(deck) })}
          >
            1 · Learn in order
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => onStart({ label: 'Meeting flow', cards: meetingFlow(deck) })}
          >
            2 · Meeting flow
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => onStart({ label: 'Mix it up', cards: shuffle(deck.cards) })}
          >
            3 · Mix it up
          </button>
        </div>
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
            onClick={() => onStart({ label: 'Quick 10', cards: shuffle(deck.cards).slice(0, 10) })}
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
        </div>
      </section>

      <section className="board">
        <div className="board-column">
          <h2>
            Finished <span className="count">{finished.length}</span>
          </h2>
          <p className="board-hint">Answered right twice in a row or better.</p>
          {finished.length === 0 ? (
            <p className="empty">Nothing yet — cards land here once you know them cold.</p>
          ) : (
            <>
              <ul className="finished-list">
                {finished.map((card) => (
                  <li key={card.id}>
                    <button
                      type="button"
                      className="finished-row"
                      onClick={() => onStart({ label: card.section, cards: [card] })}
                    >
                      <span className="finished-front">{card.front}</span>
                      <span className="finished-section">{card.section}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="secondary"
                onClick={() => onStart({ label: 'Finished cards', cards: shuffle(finished) })}
              >
                Re-test all {finished.length}
              </button>
            </>
          )}
        </div>

        <div className="board-column">
          <h2>
            Still to learn <span className="count">{remaining.length}</span>
          </h2>
          <p className="board-hint">Tap a category to study it.</p>
          {remaining.length === 0 ? (
            <p className="empty">Every category is finished. Keep the due reviews going.</p>
          ) : (
            <ul className="section-list">
              {remaining.map((stat) => (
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
                      {stat.mastered}/{stat.total} finished · {stat.due} due
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
